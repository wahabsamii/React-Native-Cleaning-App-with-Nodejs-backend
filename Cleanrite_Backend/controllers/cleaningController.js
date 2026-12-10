import CleaningService from '../models/cleaningService.js';
import {v2 as cloudinary} from 'cloudinary'
import mongoose from 'mongoose'
import Booking from '../models/bookingModel.js';
import { tracingChannel } from 'diagnostics_channel';
// Add a new Cleaning Service
export const addCleaningService = async (req, res) => {
  try {
    const { name, description, category, price } = req.body;
    const image = req.file;
    if (!image) return res.status(400).json({ success: false, message: 'Image is required' });

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(image.path, { folder: 'cleaning_services' });

    const newService = new CleaningService({
      name,
      description,
      category,
      price,
      imageUrl: result.secure_url, 
    });

    await newService.save();
    res.status(201).json({ success: true, message: 'Cleaning service added successfully', newService });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get all Cleaning Services
export const getCleaningServices = async (req, res) => {
  try {
    const services = await CleaningService.find().populate('category');
    res.status(200).json({ success: true, services });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Delete a Cleaning Service
export const deleteCleaningService = async (req, res) => {
  try {
    const { id } = req.params;
    await CleaningService.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Cleaning service deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};


// signle user bookings
export const MyBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log("Received userId:", userId);

    const bookings = await Booking.find({userId: userId.trim()});
    console.log(bookings);

    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const AllBookings = async (req,res) => {
  console.log("all")
  try {
    const bookings = await Booking.find();
    return res.json({success:true, bookings})
  } catch (error) {
    console.log(error)
  }
}