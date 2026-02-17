// src/routes/policyRoutes.js
import express from "express";
import {
  createPolicy,
  listPolicies,
  getPolicy,
  updatePolicy,
  approvePolicy,
} from "../controllers/policyController.js";

import { auth } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";

const router = express.Router();

router.use(auth);

// CREATE — Underwriter or Admin
router.post(
  "/",
  allowRoles("UNDERWRITER", "ADMIN"),
  createPolicy
);

// LIST & VIEW — Everyone logged in
router.get("/", listPolicies);
router.get("/:id", getPolicy);

// UPDATE — Underwriter or Admin
router.put(
  "/:id",
  allowRoles("UNDERWRITER", "ADMIN"),
  updatePolicy
);

// APPROVE — Admin only
router.post(
  "/:id/approve",
  allowRoles("UNDERWRITER","ADMIN"),
  approvePolicy
);

export default router;
