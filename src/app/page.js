import Image from "next/image";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="h-100 bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-700 mb-4">
            Tools Issue Management System</h1>

          <p className="text-gray-600 text-lg mb-8">
            Manage Tool Inventory, Issue & Return Process Efficiently
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a href="/register" className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
              Register </a>

            <a href="/admin/login" className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600">
              Admin Login</a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}