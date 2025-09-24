import express from 'express';
import { createCustomers, getAllCustomers, updateProgress } from '../controllers/dashboardController.js';

const router = express.Router();;

router.post("/createCustomers", createCustomers);
router.get("/getAllCustomers", getAllCustomers)
router.put("/updateProgress_Status", updateProgress);

export default router;