import express from "express";
import {
  submitClaim,
  listClaims,
  getClaim,
  updateClaim,
  changeClaimStatus,
} from "../controllers/claimController.js";

import { auth } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";

const router = express.Router();

router.use(auth);

// SUBMIT — Policyholder/Adjuster/Admin
router.post("/", allowRoles("CLAIMS_ADJUSTER", "ADMIN"), submitClaim);

// LIST — All logged in users
router.get("/", listClaims);

// GET ONE
router.get("/:id", getClaim);

// UPDATE — Admin OR Claims Adjuster
router.put("/:id", allowRoles("CLAIMS_ADJUSTER", "ADMIN"), updateClaim);

// STATUS CHANGE — Claims Adjuster OR Admin
router.patch(
  "/:id/status",
  allowRoles("CLAIMS_ADJUSTER", "ADMIN"),
  changeClaimStatus
);

export default router;
