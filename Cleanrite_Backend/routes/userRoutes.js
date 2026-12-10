import express from 'express';
import { Login, Logout, Register, UpdateUser } from '../controllers/authController.js';
import upload from '../middlewares/upload.js'
const routes = express.Router();

routes.post('/register', Register)
routes.post('/login', Login)
routes.post('/logout', Logout)
routes.post('/update',upload.single('image') ,UpdateUser)

export default routes;