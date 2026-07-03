"use client";

import Link from "next/link";

export default function MechanicDashboard() {
  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">

        {/* Welcome */}
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-3xl font-bold text-blue-700">
            Welcome Tools Issue Management System
          </h2>

          <p className="text-gray-600 mt-2">
            Manage your issued tools and view available inventory.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-blue-600 text-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold">Available Tools</h3>
            <p className="text-4xl font-bold mt-3">25</p>
          </div>

          <div className="bg-green-600 text-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold">Issued Tools</h3>
            <p className="text-4xl font-bold mt-3">3</p>
          </div>

          <div className="bg-yellow-500 text-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold">Returned Tools</h3>
            <p className="text-4xl font-bold mt-3">8</p>
          </div>

        </div>

        {/* Tool Table */}
        <div className="bg-white rounded-xl shadow p-6">

          <div className="flex justify-between items-center mb-5">
            <h3 className="text-2xl font-bold text-gray-800">
              Available Tools
            </h3>

            <Link
              href="/mechanic/issue-history"
              className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
            >
              Issue History
            </Link>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full border border-gray-300">

              <thead className="bg-blue-700 text-white">

                <tr>
                  <th className="p-3">Tool Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Inventory No.</th>
                  <th className="p-3">Available Qty</th>
                  <th className="p-3">Action</th>
                </tr>

              </thead>

              <tbody>

                <tr className="text-center border-b">
                  <td className="p-3">Hammer</td>
                  <td className="p-3">Hammer</td>
                  <td className="p-3">HM001</td>
                  <td className="p-3">12</td>

                  <td className="p-3">
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
                      Issue
                    </button>
                  </td>
                </tr>

                <tr className="text-center border-b">
                  <td className="p-3">Screw Driver</td>
                  <td className="p-3">Hand Tool</td>
                  <td className="p-3">SD102</td>
                  <td className="p-3">20</td>

                  <td className="p-3">
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
                      Issue
                    </button>
                  </td>
                </tr>

                <tr className="text-center">
                  <td className="p-3">Wrench</td>
                  <td className="p-3">Wrench</td>
                  <td className="p-3">WR010</td>
                  <td className="p-3">8</td>

                  <td className="p-3">
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
                      Issue
                    </button>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

          <div className="mt-8 flex justify-end">

            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg">
              Logout
            </button>

          </div>

        </div>

      </div>
    </>
  );
}