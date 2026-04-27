import { Router, type IRouter } from "express";
import healthRouter from "./health";
import nlpRouter from "./nlp";
import ragRouter from "./rag";
import analysisRouter from "./analysis";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/nlp", nlpRouter);
router.use("/rag", ragRouter);
router.use("/analysis", analysisRouter);

export default router;
