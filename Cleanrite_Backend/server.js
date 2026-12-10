import express, { urlencoded } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from './routes/userRoutes.js';
import cleaningServicesRoutes from './routes/cleaningServicesRoutes.js'
import categoryRoutes from './routes/cetagoriesRoutes.js'
import connectCloudinary from "./config/cloudinary.js";
import authRoutes from './routes/authRoutes.js'
import Booking from "./models/bookingModel.js";
dotenv.config(); // Load environment variables

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const dbString = process.env.MONGO_URI;

mongoose.connect(dbString, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Database connected successfully"))
    .catch((error) => console.error("Database connection error:", error));
connectCloudinary()
// Routes
// A simple route to test the server
app.get('/', (req, res) => {
  res.send('Hello from Vercel-ready Node.js 2 server!');
});

app.use('/api/user/', userRoutes);
app.use('/api/auth/', authRoutes);
app.use('/api/cleaning-services', cleaningServicesRoutes);
app.use('/api/categories', categoryRoutes);
app.post('/bookings', async (req, res) => {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.json({ success: true, message: 'Booking confirmed' });
  });
// Start Server
// const PORT = process.env.PORT || 3002;
// app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
export default app;