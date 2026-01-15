import express from 'express'
import Route_protection from '../middleware/auth.middleware.js';
import { Recommends,Friends,SendFriendRequest,AcceptFriendRequest,outgoingFriendRequests,getFriendRequests} from '../controllers/user.controller.js';
const router = express.Router();

router.use(Route_protection);

router.get('/',Recommends);
router.get('/friends',Friends);

router.post('/friend-request/:id',SendFriendRequest);
router.put('/friend-request/:id/accept',AcceptFriendRequest);

router.get('/friend-requests',getFriendRequests); 
router.get('/outgoing-friend-requests',outgoingFriendRequests); 
export default router;
