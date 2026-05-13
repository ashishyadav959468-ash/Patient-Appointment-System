import validator from "validator";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctormodel.js";
import jwt from 'jsonwebtoken';
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/usermodel.js";


const addDoctor = async (req, res) => {
  try {
    const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
    const imageFile = req.file;

    // check for all data
    if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
      return res.json({ success: false, message: "Missing Details" });
    }

    // validate email
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please enter a valid email" });
    }

    // validate password
    if (password.length < 8) {
      return res.json({ success: false, message: "Password must be at least 8 characters" });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // upload image
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" });
    const imageUrl = imageUpload.secure_url;

    // prepare doctor data
    const doctorData = {
      name,
      email,
      image: imageUrl,
      password: hashedPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: JSON.parse(address),
      date: Date.now(),
    };

    // save doctor
    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    //  send only one response
    return res.json({
      success: true,
      message: "Doctor added successfully",
      doctor: newDoctor,
    });

  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
}

// API for admin Login
const loginAdmin = async (req,res) => {
  try {
    const { email, password } = req.body;

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      
     const token = jwt.sign(
  { email: process.env.ADMIN_EMAIL }, 
  process.env.JWT_SECRET,
  { expiresIn: "30d" }
);

      return res.json({ success: true, token });

    } else {
      return res.json({ success: false, message: "Invalid credentials" });
    }

  } catch(error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
}

// ApI to get all doctors list for admin panel
const allDoctors =  async (req, res) =>{
 try {
   
  const doctors = await doctorModel.find({}).select('-password')
  res.json({success:true,doctors})

 } catch(error){
   console.error(error);
    return res.json({ success: false, message: error.message });
  
 }
}

// API to get all appointments list
const appointmentsAdmin = async (req, res) => {
   
  try {
    
    const appointments = await appointmentModel.find({})
    res.json({success:true,appointments})
  }
  catch(error){
   console.error(error);
    return res.json({ success: false, message: error.message });
  
 }
}

 //API for appointment cancellation
 const appointmentcancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;
  

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // Get doctor, date, time
    const { docId, slotDate, slotTime } = appointment;

    // Mark appointment cancelled
    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

    //  Remove slot from doctor.slots_booked
    const doctor = await doctorModel.findById(docId);
    let slots = doctor.slots_booked;

    if (slots[slotDate]) {
      slots[slotDate] = slots[slotDate].filter(time => time !== slotTime);
    }

    await doctorModel.findByIdAndUpdate(docId, { slots_booked: slots });

    res.json({ success: true, message: "Appointment cancelled " });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}

// ApI to get  dashboard data for admin panel
const adminDashboard = async (req, res) => {
  try {
    const doctors = await doctorModel.find({})
    const users = await userModel.find({})
    const appointments = await appointmentModel.find({})

    const dashData = {
      doctors: doctors.length,
      appointments: appointments.length,
      patients: users.length,
      latestAppointments: appointments.reverse().slice(0,5)
    };

    res.json({ success: true, dashData })

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


export { addDoctor, loginAdmin, allDoctors, appointmentsAdmin, appointmentcancel, adminDashboard }
