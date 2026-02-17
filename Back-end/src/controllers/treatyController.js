
import Treaty from "../models/treaty.js";

export const createTreaty = async (req, res) => {
  const t = new Treaty(req.body);
  await t.save();
  res.json({ msg: "Treaty created", treaty: t });
};

export const listTreaties = async (req, res) => {
  res.json(await Treaty.find().populate("reinsurerId"));
};

export const updateTreaty = async (req, res) => {
  const t = await Treaty.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ msg: "Treaty updated", t });
};

export const deleteTreaty = async (req, res) => {
  await Treaty.findByIdAndDelete(req.params.id);
  res.json({ msg: "Treaty deleted" });
};
