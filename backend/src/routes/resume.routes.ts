import { Router } from "express";

import { authenticate } from "../middlewares/auth.middleware";
import { uploadResume } from "../middlewares/upload.middleware";
import { getUserResumesController , deleteResumeController, updateResumeController,} from "../controllers/resume.controller";
import { uploadResumeController } from "../controllers/resume.controller";

const router = Router();

router.post("/upload",authenticate, uploadResume.single("resume"), uploadResumeController);

router.get( "/",authenticate,getUserResumesController);

router.delete( "/:resumeId", authenticate, deleteResumeController);

router.put("/:resumeId",authenticate,uploadResume.single("resume"),updateResumeController);
export default router;