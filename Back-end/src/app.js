
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
const app = express()
import adminRoutes from "./routes/adminRoutes.js";
import policyRoutes from "./routes/policyRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";
import reinsuranceRoutes from "./routes/reinsuranceRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import reinsurerRoutes from "./routes/reinsurerRoutes.js";





app.use(express.json());
app.use(cors())

app.use("/api/admin/users", adminRoutes );
app.use("/api/auth", authRoutes);
app.use("/api/policy", policyRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/reinsurance", reinsuranceRoutes);
app.use("/api/admin/reinsurer", reinsurerRoutes);




app.get("/",(req,res)=>res.send("server running"));





export default app;