import express from 'express';
import { addCategory, DeleteById, getCategories, UpdateCategory } from '../controllers/categoryController.js';
import verifyToken from '../middlewares/auth.js';
import upload from '../middlewares/upload.js';

const router = express.Router();

router.post('/add',upload.single('image'), addCategory);
router.get('/all', getCategories);
router.delete('/:id', DeleteById);
router.put('/:id', UpdateCategory);

export default router;
