"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function AdminLogin() {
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


    alert("Admin Login Successfully");
    router.push("/admin/dashboard");
  };

  return (
    <>
      <Navbar />
      <div className="pt-5 bg-gray-100 flex justify-center items-center px-4">
        <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Admin Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2 font-medium">Email</label>
              <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} required className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Password</label>
              <input type="password" name="password" placeholder="Enter Password"
                value={formData.password} onChange={handleChange} required className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button type="submit" className="w-full bg-black cursor-pointer text-white py-3 rounded-lg font-semibold"
            >Login</button>
          </form>

          <div className="text-center mt-6">
            <Link href="/" className="text-blue-700 underline" >
              Back to Home </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}