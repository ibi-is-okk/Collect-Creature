const Creature = require('../models/Creature');

exports.getCreatures = async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ error: 'Not logged in' });
  const creatures = await Creature.find({ owner: req.session.userId });
  res.json(creatures);
};

exports.addCreature = async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ error: 'Not logged in' });
  const { name, power } = req.body;
  const creature = new Creature({ name, power, owner: req.session.userId });
  await creature.save();
  res.status(201).json(creature);
};

exports.deleteCreature = async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ error: 'Not logged in' });
  const creature = await Creature.findOneAndDelete({ _id: req.params.id, owner: req.session.userId });
  if (!creature) return res.status(404).json({ error: 'Creature not found' });
  res.json({ message: 'Creature deleted' });
};
