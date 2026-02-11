// routes/certificateRoutes.js
import express from "express";
// import {  getCertificateById } from "../controllers/certificate.controller.js";
import { getCertificateById } from "../controllers/verify.controller.js";

const router = express.Router();

// GET -> get certificate by ID
router.get("/:id", getCertificateById);


export default router;
