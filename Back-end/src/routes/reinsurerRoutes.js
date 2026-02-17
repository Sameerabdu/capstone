import express from "express";
import { auth } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";
import { createReinsurer, listReinsurers } from "../controllers/reinsurerController.js";

const router = express.Router();

router.use(auth);

// Only Admin & Reinsurance Manager can create/list reinsurers
router.post("/", allowRoles("ADMIN", "REINSURANCE_MANAGER"), createReinsurer);
router.get("/", allowRoles("ADMIN", "REINSURANCE_MANAGER"), listReinsurers);

export default router;
