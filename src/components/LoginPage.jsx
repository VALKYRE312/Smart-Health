import React, { useState, useEffect } from "react";
import "./../style.css"; // optional if you use the input class below

const LoginPage = () => {
  const [otpSent, setOtpSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    password: "",
    otp: "",
  });

  useEffect(() => {
    // Ask for location permission
    navigator.geolocation.getCurrentPosition(
      (pos) => console.log("Location:", pos.coords),
      (err) => console.log("Location access denied", err)
    );

    // Ask for camera permission
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then(() => console.log("Camera access granted"))
      .catch((err) => console.log("Camera access denied", err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSendOtp = () => {
    alert("OTP sent to " + form.phone);
    setOtpSent(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Account created successfully!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#eef2ff] font-[Poppins]">
      <div className="flex w-[90%] md:w-[70%] bg-white shadow-xl rounded-2xl overflow-hidden">
        {/* Left - Form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Account</h2>
          <button className="flex items-center justify-center w-full border rounded-md py-2 mb-4 hover:bg-gray-50">
            <img src="/google-icon.png" alt="Google" className="w-5 mr-2" />
            Sign up with Google
          </button>

          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="mx-2 text-gray-500 text-sm">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Full Name" className="input" onChange={handleChange} />
            <input type="number" name="age" placeholder="Age" className="input" onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" className="input" onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" className="input" onChange={handleChange} />
            <input type="password" name="password" placeholder="Password" className="input" onChange={handleChange} />

            {otpSent && (
              <input type="text" name="otp" placeholder="Enter OTP" className="input" onChange={handleChange} />
            )}

            {!otpSent ? (
              <button
                type="button"
                onClick={handleSendOtp}
                className="w-full py-2 bg-indigo-600 text-white rounded-md mt-3 hover:bg-indigo-700 transition"
              >
                Send OTP
              </button>
            ) : (
              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 text-white rounded-md mt-3 hover:bg-indigo-700 transition"
              >
                Create Account
              </button>
            )}
          </form>

          <p className="text-sm text-center mt-4 text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="text-indigo-600 hover:underline">Log in</a>
          </p>
        </div>

        {/* Right - Illustration */}
        <div className="hidden md:flex w-1/2 bg-[#eef2ff] items-center justify-center">
          <img src="/login-illustration.png" alt="Login illustration" className="w-4/5 drop-shadow-lg" />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
