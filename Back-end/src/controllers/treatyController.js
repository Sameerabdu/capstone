import Treaty from "../models/treaty.js";
import Reinsurer from "../models/reinsurer.js";

export const createTreaty = async (req, res) => {
  try {
    const { reinsurerCode, ...rest } = req.body;  

    // Find reinsurer by code
    const reinsurer = await Reinsurer.findOne({ code: reinsurerCode });
    if (!reinsurer) {
      return res.status(400).json({ msg: "Invalid reinsurer code" });
    }

    // Create treaty using reinsurerId found automatically
    const treaty = new Treaty({
      ...rest,  
      reinsurerId: reinsurer._id,  
    });

    await treaty.save();

    res.json({ msg: "Treaty created", treaty });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

export const listTreaties = async (req, res) => {
  const data = await Treaty.find().populate("reinsurerId");
  res.json(data);
};

export const updateTreaty = async (req, res) => {
  const t = await Treaty.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
  });
  res.json({ msg: "Treaty updated", t });
};

export const deleteTreaty = async (req, res) => {
  await Treaty.findByIdAndDelete(req.params.id);
  res.json({ msg: "Treaty deleted" });
};
