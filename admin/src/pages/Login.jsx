import React, { useContext, useState } from "react";
import adminImg from "../assets/admin.png";   
import doctorImg from "../assets/doctor.png";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../context/DoctorContext";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setAToken, backendUrl } = useContext(AdminContext);
  const {setDToken} = useContext(DoctorContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();   

    try {
      if (state === "Admin") {
        const { data } = await axios.post(
          backendUrl + "/api/admin/login",
          { email, password }
        );

        if (data.success) {   
          console.log("JWT Token:", data.token);
          setAToken(data.token);   
          localStorage.setItem("adminToken", data.token); 
        } else{
            toast.error(data.message)
        } 
      }
      else{
         const {data} = await axios.post(backendUrl + '/api/doctor/login',{email, password})
         if (data.success) {   
          console.log("JWT Token:", data.token);
          setDToken(data.token);   
          localStorage.setItem("dToken", data.token); 
          
        } else{
            toast.error(data.message)
        } 

      }
      
        
      
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
    }
  };

  //  Dynamic image change
  const imageSrc = state === "Admin" ? adminImg : doctorImg;

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
      <div className="flex bg-white shadow-xl rounded-2xl overflow-hidden w-[850px]">
        
        {/* Left Side - Dynamic Image */}
        <div className="w-1/2 flex items-center justify-center">
          <img
            src={imageSrc}
            alt={`${state} Illustration`}
            className="p-8 max-h-[400px] object-contain transition-all duration-500"
          />
        </div>

        {/* Right Side - Form */}
        <form
          onSubmit={onSubmitHandler}
          className="flex flex-col gap-3 items-start p-8 min-w-[340px] sm:min-w-[384px] w-1/2 text-[#5E5E5E] text-sm"
        >
          <p className="text-3xl font-bold m-auto text-gray-700">
            <span className="text-darkgreen">{state}</span> Login
          </p>

          <div className="w-full">
            <p className="text-gray-600 font-medium">Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="border border-gray-300 rounded-lg w-full p-2 mt-1 focus:ring-2 focus:ring-darkgreen outline-none"
              type="email"
              required
            />
          </div>

          <div className="w-full">
            <p className="text-gray-600 font-medium">Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="border border-gray-300 rounded-lg w-full p-2 mt-1 focus:ring-2 focus:ring-darkgreen outline-none"
              type="password"
              required
            />
          </div>
             <button
             type="submit"
                className="bg-darkgreen text-white w-full py-2 rounded-lg text-base font-semibold hover:scale-105 hover:shadow-lg transition-transform duration-300"
               >
               Login
               </button>

            {state === "Admin" ? (
            <p className="text-gray-600">
              Doctor Login?{" "}
              <span
                className="text-darkgreen underline cursor-pointer font-medium"
                onClick={() => setState("Doctor")}
              >
                Click here
              </span>
            </p>
          ) : (
            <p className="text-gray-600">
              Admin Login?{" "}
              <span
                className="text-darkgreen underline cursor-pointer font-medium"
                onClick={() => setState("Admin")}
              >
                Click here
              </span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
