"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {

  const [showPopup, setShowPopup] = useState(false);
  const [showMechanics, setShowMechanics] = useState(false);
  const [showIssue, setShowIssue] = useState(false);

  const [tools, setTools] = useState([]);

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    tool_name: "",
    tool_category: "",
    inventory_number: "",
    quantity: "",
    image: "",
  });

  //==============================
  // Input Change
  //==============================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  //==============================
  // GET Tools
  //==============================

  const getTools = async () => {

    try {

      const res = await fetch("/api/tools");

      const data = await res.json();

      if (data.success) {

        setTools(data.data);

      }

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {
    getTools();
  }, []);

  //==============================
  // ADD TOOL
  //==============================

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/tools", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      alert(data.message);
      if (data.success) {
        setFormData({
          tool_name: "",
          tool_category: "",
          inventory_number: "",
          quantity: "",
          image: "",
        });
        setShowPopup(false);
        getTools();
      }
    } catch (err) {
      console.log(err);
    }
  };

  //==============================
  // Edit Button Click
  //==============================

  const handleEdit = (item) => {
    setEditId(item.id);
    setFormData({
      tool_name: item.tool_name,
      tool_category: item.tool_category,
      inventory_number: item.inventory_number,
      quantity: item.quantity,
      image: item.image,
    });
    setShowPopup(true);
  };

  //==============================
  // UPDATE TOOL
  //==============================

  const updateTool = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch("/api/tools", {

        method: "PUT",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          id: editId,

          ...formData,

        }),

      });

      const data = await res.json();

      alert(data.message);

      if (data.success) {

        setEditId(null);

        setShowPopup(false);

        getTools();

      }

    } catch (err) {

      console.log(err);

    }

  };

  //==============================
  // DELETE TOOL
  //==============================

  const deleteTool = async (id) => {

    if (!confirm("Delete Tool ?")) return;

    try {

      const res = await fetch("/api/tools", {

        method: "DELETE",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          id,

        }),

      });

      const data = await res.json();

      alert(data.message);

      getTools();

    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>

      <div className="container mx-auto p-8">

        <h1 className="text-3xl font-bold mb-8">
          Admin Dashboard
        </h1>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-5">
          <div className="bg-blue-600 text-white p-6 rounded-lg">
            <h3>Total Tools</h3>
            <h1 className="text-4xl mt-2">{tools.length}</h1>
          </div>

          <div className="bg-green-600 text-white p-6 rounded-lg">
            <h3>Mechanics</h3>
            <h1 className="text-4xl mt-2">10</h1>
          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-lg">
            <h3>Issued</h3>
            <h1 className="text-4xl mt-2">12</h1>
          </div>

          <div className="bg-red-500 text-white p-6 rounded-lg">
            <h3>Returned</h3>
            <h1 className="text-4xl mt-2">8</h1>
          </div>

        </div>

        <div className="flex flex-wrap gap-4 mt-8">
          <button onClick={() => setShowPopup(true)}
            className="bg-blue-700 text-white px-5 py-2 rounded cursor-pointer"
          >Add Tool</button>

          <button className="bg-green-700 text-white px-5 py-2 rounded cursor-pointer"
          > Manage Tools </button>

          <button onClick={() => setShowMechanics(!showMechanics)}
            className="bg-purple-700 text-white px-5 py-2 rounded cursor-pointer"
          > Mechanics</button>

          <button onClick={() => setShowIssue(!showIssue)}
            className="bg-orange-600 text-white px-5 py-2 rounded cursor-pointer"
          >Issue Register </button>
          <button className="bg-red-600 text-white px-5 py-2 rounded cursor-pointer">
            Logout</button>
        </div>

        <div className="bg-white shadow rounded-lg mt-10 p-5">

          <h2 className="text-xl font-bold mb-5">
            Tool List
          </h2>

          <table className="w-full border">

            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Tool</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody> {
                tools.length > 0 ? (
                tools.map((item) => (
                <tr key={item.id} className="text-center border-b">
                <td className="p-3"> {item.tool_name} </td>
                <td>{item.tool_category}</td>
                <td>{item.quantity} </td>
                <td><button
                onClick={() => handleEdit(item)}
                className="bg-green-500 text-white px-3 py-1 rounded cursor-pointer"
                >Edit</button></td>
                <td> <button
                onClick={() => deleteTool(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
                >Delete</button>
                </td>
                </tr>
                ))
                ) : (<tr>

                <td colSpan="5"
                className="text-center p-5">
                No Tool Found</td>
                </tr>
                ) }
          </tbody>
          </table>
        </div>

        {/* Mechanics */}

        {showMechanics && (

          <div className="bg-white mt-8 p-5 rounded shadow">

            <h2 className="text-xl font-bold mb-4">
              Mechanics
            </h2>

            <table className="w-full border">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Level</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <td>Ritu</td>
                  <td>ritu@gmail.com</td>
                  <td>Expert</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {showIssue && (
          <div className="bg-white mt-8 p-5 rounded shadow">
            <h2 className="text-xl font-bold mb-4">
              Issue Register </h2>
            <table className="w-full border">
              <thead><tr>
                  <th>Mechanic</th>
                  <th>Tool</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">

                  <td>Ritu</td>

                  <td>Hammer</td>

                  <td>Issued</td>

                </tr>

              </tbody>

            </table>

          </div>

        )}

      </div>


      {/* Popup */}

      {showPopup && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

          <div className="bg-white rounded-lg p-8 w-[500px]">

            <h2 className="text-2xl font-bold mb-5">
              Add Tool</h2>

            <form onSubmit={editId ? updateTool : handleSubmit}>

            <input  type="text" name="tool_name" placeholder="Tool Name"
                value={formData.tool_name} onChange={handleChange}
                className="border w-full p-3 mb-3 rounded"  required />

            <input type="text" name="tool_category" placeholder="Category"
                value={formData.tool_category} onChange={handleChange}
                className="border w-full p-3 mb-3 rounded"  required />

            <input type="text" name="inventory_number"  placeholder="Inventory Number"
                value={formData.inventory_number} onChange={handleChange}
                className="border w-full p-3 mb-3 rounded" required />

            <input  type="number"  name="quantity" placeholder="Quantity"
                value={formData.quantity} onChange={handleChange}
                className="border w-full p-3 mb-3 rounded" required/>

            <input type="text"
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleChange}
                className="border w-full p-3 mb-5 rounded"
            />

            <div className="flex gap-3">

                <button type="submit"
                className="bg-blue-700 text-white px-5 py-2 rounded cursor-pointer">
                {editId ? "Update Tool" : "Save Tool"}
                </button>

                <button type="button" onClick={() => { setShowPopup(false);
                    setEditId(null);}}
                className="bg-red-600 text-white px-5 py-2 rounded cursor-pointer"
                > Close </button>
            </div>
            </form>
            
          </div>

        </div>

      )}

    </>
  );
}