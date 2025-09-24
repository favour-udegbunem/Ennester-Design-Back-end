import express from 'express';
import { createItems, getAllItems } from '../controllers/catalogController.js';

const router = express.Router();

router.post("/createItems", createItems);
router.get("/getAllItems", getAllItems);

export default router;