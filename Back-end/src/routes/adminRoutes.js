// src/routes/adminRoutes.js
import express from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/adminController.js";

import { auth } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";

const router = express.Router();

// ONLY ADMIN CAN ACCESS THESE ROUTES
router.use(auth, allowRoles("ADMIN"));

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
