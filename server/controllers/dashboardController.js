import Client from '../models/Client.js';
import Project from '../models/Project.js';
import Income from '../models/Income.js';
import ColdCall from '../models/ColdCall.js';

const monthKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

const monthLabel = (key) => {
  const [y, m] = key.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(m, 10) - 1]} ${y}`;
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalClients = await Client.countDocuments();
    const activeProjects = await Project.countDocuments({
      status: { $in: ['Not Started', 'In Progress', 'In Review'] },
    });
    const leadsInPipeline = await Client.countDocuments({
      status: { $in: ['Lead', 'Prospect'] },
    });

    const incomeEntries = await Income.find();
    const totalEarnedINR = incomeEntries
      .filter((e) => e.currency === 'INR')
      .reduce((s, e) => s + e.amount, 0);
    const totalEarnedUSD = incomeEntries
      .filter((e) => e.currency === 'USD')
      .reduce((s, e) => s + e.amount, 0);

    const recentProjects = await Project.find()
      .populate('client', 'name businessName')
      .sort({ updatedAt: -1 })
      .limit(5);

    const now = new Date();
    const clientFollowUps = await Client.find({
      followUpDate: { $gte: now },
    })
      .sort({ followUpDate: 1 })
      .limit(10)
      .select('name businessName followUpDate status country');

    const coldCallFollowUps = await ColdCall.find({
      followUpDate: { $gte: now },
      linkedClient: null,
    })
      .sort({ followUpDate: 1 })
      .limit(10)
      .select('businessName contactName followUpDate outcome country');

    const upcomingFollowUps = [
      ...clientFollowUps.map((c) => ({
        type: 'client',
        id: c._id,
        name: c.name,
        businessName: c.businessName,
        followUpDate: c.followUpDate,
        status: c.status,
        country: c.country,
      })),
      ...coldCallFollowUps.map((c) => ({
        type: 'coldcall',
        id: c._id,
        name: c.contactName || c.businessName,
        businessName: c.businessName,
        followUpDate: c.followUpDate,
        status: c.outcome,
        country: c.country,
      })),
    ]
      .sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))
      .slice(0, 10);

    const byMonthINR = {};
    const byMonthUSD = {};
    incomeEntries.forEach((e) => {
      const key = monthKey(e.receivedDate);
      if (e.currency === 'INR') {
        byMonthINR[key] = (byMonthINR[key] || 0) + e.amount;
      } else {
        byMonthUSD[key] = (byMonthUSD[key] || 0) + e.amount;
      }
    });
    const allMonths = [...new Set([...Object.keys(byMonthINR), ...Object.keys(byMonthUSD)])].sort();
    const monthlyEarnings = allMonths.map((key) => ({
      month: key,
      label: monthLabel(key),
      INR: byMonthINR[key] || 0,
      USD: byMonthUSD[key] || 0,
    }));

    const statusCounts = await Project.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);
    const kanbanStatuses = ['Not Started', 'In Progress', 'In Review', 'Completed'];
    const projectStatusBreakdown = kanbanStatuses.map((status) => ({
      status,
      count: statusCounts.find((s) => s._id === status)?.count || 0,
    }));

    res.json({
      metrics: {
        totalClients,
        activeProjects,
        totalEarnedINR,
        totalEarnedUSD,
        leadsInPipeline,
      },
      recentProjects,
      upcomingFollowUps,
      monthlyEarnings,
      projectStatusBreakdown,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
