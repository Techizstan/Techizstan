import Portfolio from '../models/Portfolio.js';
export const getPortfolio = async (req, res) => {
  const items = await Portfolio.find().sort({ createdAt: -1 });
  res.json(items);
};
export const getPortfolioItem = async (req, res) => {
  const item = await Portfolio.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};
export const createPortfolio = async (req, res) => {
  const item = new Portfolio(req.body);
  await item.save();
  res.status(201).json(item);
};
export const updatePortfolio = async (req, res) => {
  const item = await Portfolio.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  Object.assign(item, req.body);
  await item.save();
  res.json(item);
};
export const deletePortfolio = async (req, res) => {
  await Portfolio.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};
