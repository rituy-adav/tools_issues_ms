"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Login Successfully");
    router.push("/mechanic/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">

          <h2 className="text-3xl font-bold text-center text-gray-800">
            Mechanic Login</h2>

          <p className="text-center text-gray-500 mb-6">
            Login to access your dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div><label className="block mb-2 font-medium">
                Email Address</label>

              <input type="email" name="email" placeholder="Enter Email" value={formData.email}
                onChange={handleChange} required className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block mb-2 font-medium">Password</label>

              <input type="password" name="password" placeholder="Enter Password" value={formData.password}
                onChange={handleChange} required className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <button type="submit" className="w-full bg-black text-white cursor-pointer py-3 rounded-lg font-semibold">
              Login</button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Do not have an account?{" "}
              <Link href="/register" className="text-blue-700 font-semibold hover:underline" >
                Register</Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}