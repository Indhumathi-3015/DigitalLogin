import React, { useState } from "react";

const Register = () => {
  //state Initialization
  const [userInfo, setUserInfo] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setUserInfo({
      ...userInfo,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/Register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userInfo),
      });

      const data = await res.json();

      alert(data?.Message); // ✅ correct
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-500">
      <div className="w-[500px] h-[500px] bg-purple-300 rounded-xl shadow-2xl p-6">
        <h1 className="text-2xl font-bold text-center">Welcome Back</h1>

        <h2 className="text-md text-gray-700 text-center mt-2 mb-4">
          Sign in to your workspace
        </h2>

        <div className="bg-white rounded-md shadow-lg p-4 flex flex-col gap-3">
          <div>
            <label className="text-md font-medium">User Name</label>
            <input
              name="userName"
              type="text"
              className="w-full p-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={userInfo?.userName}
              onChange={(e) => handleInputChange(e)}
            />
          </div>

          <div>
            <label className="text-md font-medium">Email</label>
            <input
              name="email"
              type="email"
              className="w-full p-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={userInfo?.email}
              onChange={(e) => handleInputChange(e)}
            />
          </div>

          <div>
            <label className="text-md font-medium">Password</label>
            <input
              name="password"
              type="password"
              className="w-full p-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={userInfo?.password}
              onChange={(e) => handleInputChange(e)}
            />
          </div>

          <button
            className="mt-3 bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition"
            onClick={handleRegister}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
