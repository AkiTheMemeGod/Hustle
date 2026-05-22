import Project from '../models/Project.js';

export const getProjects = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.currency) filter.currency = req.query.currency;
    if (req.query.client) filter.client = req.query.client;
    if (req.query.type) filter.type = req.query.type;
    const projects = await Project.find(filter)
      .populate('client', 'name businessName country currency')
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate(
      'client',
      'name businessName email phone country currency'
    );
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    await project.populate('client', 'name businessName country currency');
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('client', 'name businessName country currency');
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const toggleDeliverable = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    const item = project.deliverables.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: 'Deliverable not found' });
    item.done = !item.done;
    await project.save();
    await project.populate('client', 'name businessName country currency');
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
