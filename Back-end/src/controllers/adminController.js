
import User from "../models/user.js";
import bcrypt from "bcryptjs";

// CREATE USER
export const createUser = async (req, res) => {
  const { userName,email, password, role, status } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ msg: "Email already used" });

  const passwordHash = await bcrypt.hash(password, 10);

  const user = new User({
    userName,
    email,
    passwordHash,
    role,
    status,
  });

  await user.save();
  res.json({ msg: "User created", user });
};

// GET ALL USERS
export const getUsers = async (req, res) => {
  const users = await User.find().select("-passwordHash");
  res.json(users);
};

// GET ONE USER
export const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select("-passwordHash");
  if (!user) return res.status(404).json({ msg: "User not found" });
  res.json(user);
};

// UPDATE USER
export const updateUser = async (req, res) => {
  const updates = req.body;

  // if password provided, hash it
  if (updates.password) {
    updates.passwordHash = await bcrypt.hash(updates.password, 10);
    delete updates.password;
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true }
  ).select("-passwordHash");

  res.json({ msg: "User updated", user });
};

// DELETE USER
export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "User deleted" });
};
