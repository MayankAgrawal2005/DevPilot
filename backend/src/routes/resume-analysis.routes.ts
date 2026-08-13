// import { Router } from "express";

// import { authenticate } from "../middlewares/auth.middleware";

// import {
//   extractResumeTextController,
// } from "../controllers/resume-analysis.controller";

// const router = Router();

// router.get(
//   "/:resumeId/extract-text",
//   authenticate,
//   extractResumeTextController
// );

// export default router;

import { Router } from "express";
import { downloadResumeAnalysisPDFController } from "../controllers/resume-analysis.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { getResumeAnalysisController } from "../controllers/resume-analysis.controller";
import {
  extractResumeTextController,
  analyzeResumeController,
} from "../controllers/resume-analysis.controller";

const router = Router();

// Temporary/testing endpoint
router.get( "/:resumeId/extract-text",authenticate,extractResumeTextController
);

// Main resume analysis endpoint
router.post("/:resumeId/analyze",authenticate,analyzeResumeController
);

router.get("/:resumeId",authenticate,getResumeAnalysisController
);


router.get(
  "/:resumeId/pdf",
  authenticate,
  downloadResumeAnalysisPDFController
);
export default router;