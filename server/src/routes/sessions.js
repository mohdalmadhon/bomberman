import { Router } from 'express';
import { sessionsHandler } from '../controllers/sessions.js';

const sessionRouter = Router();

sessionRouter.get("/", sessionsHandler);

export default sessionRouter;