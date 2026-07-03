"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Register() {
  const router = useRouter(); 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    level: "",
    picture: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "picture") {
      setFormData({ ...formData, picture: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  //api
  const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await response.json();
  alert(data.message);
  if (response.ok) {
    router.push("/login");
  }
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 pt-10">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Mechanic Registration</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
             <label className="mb-2 font-medium">
                Full Name</label>
              <input type="text" name="name" placeholder="Enter Full Name"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleChange} required/>
            </div>
            <div>
              <label className="mb-2 font-medium">Email</label>
              <input type="email" name="email" placeholder="Enter Email"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleChange} required/>
            </div>
            <div>
              <label className="mb-2 font-medium">Mobile Number</label>
              <input type="text" name="mobile" maxLength="10" placeholder="Enter Mobile Number"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleChange}required/>
            </div>
            <div>
              <label className="mb-2 font-medium">Password</label>
              <input type="password" name="password" placeholder="Enter Password"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleChange} required/>
            </div>
            <div>
              <label className="mb-2 font-medium">Level of Mechanic</label>
              <select name="level" className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleChange} required>
                <option value="">Select Level</option>
                <option>Expert</option>
                <option>Medium</option>
                <option>New Recruit</option>
                <option>Trainee</option>
              </select>
            </div>
            <div>
              <label className="mb-2 font-medium">Upload Picture</label>
              <input type="file" name="picture" accept="image/*"
                className="w-full border rounded-lg px-4 py-3" onChange={handleChange}/>
            </div>
            <button type="submit" className="w-full bg-black cursor-pointer text-white py-3 rounded-lg font-semibold transition">
              Register</button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}