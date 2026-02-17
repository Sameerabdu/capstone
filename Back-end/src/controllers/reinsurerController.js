import Reinsurer from "../models/reinsurer.js";

export const createReinsurer = async (req, res) => {
  try {
    const reinsurer = new Reinsurer(req.body);
    await reinsurer.save();

    res.json({ msg: "Reinsurer created", reinsurer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

export const listReinsurers = async (req, res) => {
  const data = await Reinsurer.find();
  res.json(data);
};
