import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
    service: {type:String},
    date: {type:String},
    time: {type:String},
    // address: {type:String},
    userId: {type: String, required:true}
    // userId: {type: mongoose.Schema.Types.ObjectId, ref:"User"}
  });
  
const Booking = mongoose.model('Booking', BookingSchema);
  
export default Booking;