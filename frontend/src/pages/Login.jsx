import React, { useState, useEffect, useContext } from "react";
import manImage from "../assets/page.jpg";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState("Sign Up"); // Sign Up, Login
  const [isAdmin, setIsAdmin] = useState(false); // toggle for admin login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      let data;

      if (isAdmin) {
        // Admin login
        ({ data } = await axios.post(backendUrl + "/api/admin/login", { email, password }));

        if (data.success) {
          localStorage.setItem("atoken", data.token); // store admin token
          alert("Admin login successful!");
          navigate("/add-doctor"); // redirect to admin page
        } else {
          toast.error(data.message);
        }
      } else {
        // Normal user login or signup
        if (state === "Sign Up") {
          ({ data } = await axios.post(
            backendUrl + "/api/user/register",
            { name, email, password }
          ));
        } else {
          ({ data } = await axios.post(
            backendUrl + "/api/user/login",
            { email, password }
          ));
        }

        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          navigate("/"); // redirect user home
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken && token) navigate("/");
  }, [token, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex w-[900px] bg-white shadow-2xl rounded-2xl overflow-hidden">

        {/* Left Side Image */}
        <div className="w-1/2">
          <img src={manImage} alt="Login Illustration" className="w-full h-full object-cover" />
        </div>

        {/* Right Side Form */}
        <div className="w-1/2 flex flex-col items-center justify-center p-10">
          <form onSubmit={onSubmitHandler} className="flex flex-col gap-6 w-full max-w-md">
            <p className="text-2xl font-semibold text-darkgreen-700 text-center">
              {isAdmin ? "Admin Login" : state === "Sign Up" ? "Create Account" : "Login"}
            </p>

            {!isAdmin && state === "Sign Up" && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-darkgreen-400 outline-none"
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-darkgreen-400 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-darkgreen-400 outline-none"
            />

            <button
              type="submit"
              className="bg-darkgreen text-white py-3 rounded-lg hover:bg-darkgreen-600 transition duration-300"
            >
              {isAdmin ? "Login" : state === "Sign Up" ? "Sign Up" : "Login"}
            </button>

            <p className="text-gray-500 text-center">
              {!isAdmin ? (
                <>
                  {state === "Sign Up" ? "Already have an account?" : "Don’t have an account?"}{" "}
                  <span
                    onClick={() => setState(state === "Sign Up" ? "Login" : "Sign Up")}
                    className="text-indigo-600 cursor-pointer font-medium"
                  >
                    {state === "Sign Up" ? "Login" : "Sign Up"}
                  </span>
                </>
              ) : null}
            </p>

            {/* Admin toggle */}
            <p className="text-gray-500 text-center mt-2">
              <span
                onClick={() => setIsAdmin(!isAdmin)}
                className="text-indigo-600 cursor-pointer font-medium"
              >
                {isAdmin ? "Login as User" : "Login as Admin"}
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;