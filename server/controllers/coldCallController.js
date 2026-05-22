import ColdCall from '../models/ColdCall.js';
import Client from '../models/Client.js';

export const getColdCalls = async (req, res) => {
  try {
    const filter = {};
    if (req.query.outcome) filter.outcome = req.query.outcome;
    if (req.query.country) filter.country = req.query.country;
    if (req.query.niche) filter.niche = { $regex: req.query.niche, $options: 'i' };
    if (req.query.from || req.query.to) {
      filter.callDate = {};
      if (req.query.from) filter.callDate.$gte = new Date(req.query.from);
      if (req.query.to) {
        const to = new Date(req.query.to);
        to.setHours(23, 59, 59, 999);
        filter.callDate.$lte = to;
      }
    }
    const coldCalls = await ColdCall.find(filter)
      .populate('linkedClient', 'name businessName')
      .sort({ callDate: -1 });
    res.json(coldCalls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createColdCall = async (req, res) => {
  try {
    const coldCall = await ColdCall.create(req.body);
    res.status(201).json(coldCall);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateColdCall = async (req, res) => {
  try {
    const coldCall = await ColdCall.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('linkedClient', 'name businessName');
    if (!coldCall) return res.status(404).json({ message: 'Cold call not found' });
    res.json(coldCall);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteColdCall = async (req, res) => {
  try {
    const coldCall = await ColdCall.findByIdAndDelete(req.params.id);
    if (!coldCall) return res.status(404).json({ message: 'Cold call not found' });
    res.json({ message: 'Cold call deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const convertToClient = async (req, res) => {
  try {
    const coldCall = await ColdCall.findById(req.params.id);
    if (!coldCall) return res.status(404).json({ message: 'Cold call not found' });
    if (coldCall.linkedClient) {
      return res.status(400).json({ message: 'Already converted to client' });
    }
    const currency = coldCall.country === 'USA' ? 'USD' : 'INR';
    const client = await Client.create({
      name: coldCall.contactName || coldCall.businessName,
      businessName: coldCall.businessName,
      phone: coldCall.phone,
      location: coldCall.city,
      country: coldCall.country,
      currency,
      source: 'Cold Call',
      status: 'Lead',
      notes: coldCall.notes,
      followUpDate: coldCall.followUpDate,
    });
    coldCall.linkedClient = client._id;
    coldCall.outcome = 'Converted to Client';
    await coldCall.save();
    await coldCall.populate('linkedClient', 'name businessName');
    res.status(201).json({ client, coldCall });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getColdCallStats = async () => {
  const total = await ColdCall.countDocuments();
  const interested = await ColdCall.countDocuments({ outcome: 'Interested' });
  const converted = await ColdCall.countDocuments({ outcome: 'Converted to Client' });
  const conversionRate = total > 0 ? Math.round((converted / total) * 100) : 0;
  return { total, interested, converted, conversionRate };
};
