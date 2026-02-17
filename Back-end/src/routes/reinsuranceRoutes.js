
import express from "express";
import { auth } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";

import {
  createTreaty,
  listTreaties,
  updateTreaty,
  deleteTreaty,
} from "../controllers/treatyController.js";

import {
  allocateReinsurance,
  getAllocation,
} from "../controllers/reinsuranceController.js";

const router = express.Router();

router.use(auth);

// Treaties — only Admin + Reinsurance Manager
router.post("/treaties", allowRoles("ADMIN", "REINSURANCE_MANAGER"), createTreaty);
router.get("/treaties", allowRoles("ADMIN", "REINSURANCE_MANAGER"), listTreaties);
router.put("/treaties/:id", allowRoles("ADMIN", "REINSURANCE_MANAGER"), updateTreaty);
router.delete("/treaties/:id", allowRoles("ADMIN", "REINSURANCE_MANAGER"), deleteTreaty);

// Allocation — only Admin + Reinsurance Manager
router.post(
  "/allocate/:policyId",
  allowRoles("ADMIN", "REINSURANCE_MANAGER"),
  allocateReinsurance
);

router.get(
  "/allocation/:policyId",
  allowRoles("ADMIN", "REINSURANCE_MANAGER"),
  getAllocation
);

export default router;
