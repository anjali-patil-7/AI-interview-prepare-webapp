import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import {
  generateInterviewHandler,
  getInterviewHistoryHandler,
  deleteInterviewHandler,
} from "../controllers/interview.controller";

const router = Router();

// Protect all interview routes
router.use(protect);

router.post("/generate", generateInterviewHandler);
router.get("/history", getInterviewHistoryHandler);
router.delete("/:id", deleteInterviewHandler);

export default router;
