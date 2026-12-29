const Item = require('../models/Item');

const isValidObjectId = (req, res) => {
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    res.status(400).json({ message: 'Invalid item ID' });
    return false;
  }
  return true;
};

exports.createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, status: 'Open' });
    res.status(201).json(item);
  } catch (error) {
    res.status(error.name === 'ValidationError' ? 400 : 500).json({
      message: error.name === 'ValidationError' ? error.message : 'Failed to create item',
    });
  }
};

exports.getItems = async (req, res) => {
  try {
    const { search, reportType, category } = req.query;
    const filter = {};
    if (search) filter.itemName = { $regex: search, $options: 'i' };
    if (reportType) filter.reportType = reportType;
    if (category) filter.category = category;
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch items' });
  }
};

exports.getItemById = async (req, res) => {
  if (!isValidObjectId(req, res)) return;
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch item' });
  }
};

exports.updateItem = async (req, res) => {
  if (!isValidObjectId(req, res)) return;
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(error.name === 'ValidationError' ? 400 : 500).json({
      message: error.name === 'ValidationError' ? error.message : 'Failed to update item',
    });
  }
};

exports.deleteItem = async (req, res) => {
  if (!isValidObjectId(req, res)) return;
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete item' });
  }
};
