import express from 'express';
import multer from 'multer';
import { addCleaningService, getCleaningServices, deleteCleaningService, MyBookings, AllBookings } from '../controllers/cleaningController.js';
import verifyToken from '../middlewares/auth.js';
import upload from '../middlewares/upload.js';


const router = express.Router();

router.post('/add', upload.single('image'), addCleaningService);
router.get('/all', getCleaningServices);
router.delete('/:id',verifyToken, deleteCleaningService);
router.post('/:userId', MyBookings);
router.get('/all-bookings', AllBookings)

export default router;
