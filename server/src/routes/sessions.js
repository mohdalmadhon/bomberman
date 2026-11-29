import { Router } from 'express';
import { sessionsHandler } from '../controllers/sessions';

const router = Router();

router.get("/", sessionsHandler);

export default router;