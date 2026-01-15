import express from 'express'
import Route_protection from '../middleware/auth.middleware.js';
import { GetstreamToken } from '../controllers/chat.controller.js';
const router = express.Router();

router.get('/',Route_protection,GetstreamToken);

export default router;
