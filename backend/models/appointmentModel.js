import mongoose, { Mongoose } from "mongoose";

const appointmentSchema = new mongoose.Schema({
  userId: {type: String, required:true},
  docId:{type: String, required:true},
  slotDate: {type: String, required:true},
  slotTime: {type: String, required:true},
  userData: {type: Object, required: true},
  docData: {type: Object, required: true},
  amount: {type: Number, required: true},
  date: {type: Number, required: true},
  cancelled: {type: Boolean, default: false},
    paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed"],
    default: "pending",
  },

  paymentMethod: {
    type: String,
    default: "online", // paytm / razorpay / cash
  },

  transactionId: {
    type: String,
    default: null,
  },
  isCompleted: {type: Boolean, default: false}
})

const appointmentModel = mongoose.models.appointment || mongoose.model('appointment',appointmentSchema)
export default appointmentModel
