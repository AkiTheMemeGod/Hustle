import Income from '../models/Income.js';

export const getIncome = async (req, res) => {
  try {
    const entries = await Income.find()
      .populate('project', 'title')
      .populate('client', 'name businessName')
      .sort({ receivedDate: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createIncome = async (req, res) => {
  try {
    const entry = await Income.create(req.body);
    await entry.populate(['project', 'client']);
    res.status(201).json(entry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateIncome = async (req, res) => {
  try {
    const entry = await Income.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate(['project', 'client']);
    if (!entry) return res.status(404).json({ message: 'Income entry not found' });
    res.json(entry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteIncome = async (req, res) => {
  try {
    const entry = await Income.findByIdAndDelete(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Income entry not found' });
    res.json({ message: 'Income entry deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const monthKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export const getSummary = async (req, res) => {
  try {
    const entries = await Income.find();
    const totalINR = entries.filter((e) => e.currency === 'INR').reduce((s, e) => s + e.amount, 0);
    const totalUSD = entries.filter((e) => e.currency === 'USD').reduce((s, e) => s + e.amount, 0);

    const now = new Date();
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthINR = entries
      .filter((e) => e.currency === 'INR' && new Date(e.receivedDate) >= thisMonthStart)
      .reduce((s, e) => s + e.amount, 0);
    const thisMonthUSD = entries
      .filter((e) => e.currency === 'USD' && new Date(e.receivedDate) >= thisMonthStart)
      .reduce((s, e) => s + e.amount, 0);

    const byMonth = {};
    entries.forEach((e) => {
      const key = monthKey(e.receivedDate);
      if (!byMonth[key]) byMonth[key] = { month: key, INR: 0, USD: 0 };
      byMonth[key][e.currency] += e.amount;
    });
    const monthly = Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month));

    res.json({ totalINR, totalUSD, thisMonthINR, thisMonthUSD, monthly });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const exportCSV = async (req, res) => {
  try {
    const entries = await Income.find()
      .populate('project', 'title')
      .populate('client', 'name businessName')
      .sort({ receivedDate: -1 });

    const headers = [
      'Date',
      'Description',
      'Amount',
      'Currency',
      'Type',
      'Payment Method',
      'Client',
      'Project',
    ];
    const rows = entries.map((e) => [
      new Date(e.receivedDate).toISOString().split('T')[0],
      `"${(e.description || '').replace(/"/g, '""')}"`,
      e.amount,
      e.currency,
      e.type,
      e.paymentMethod || '',
      `"${(e.client?.name || e.client?.businessName || '').replace(/"/g, '""')}"`,
      `"${(e.project?.title || '').replace(/"/g, '""')}"`,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=income-export.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
