import React, { useState } from "react";

const ManageInventory = () => {
  const [inventory, setInventory] = useState([
    { itemName: "Rice", quantity: 50, expiry: "2025-09-15" },
    { itemName: "Blankets", quantity: 10, expiry: "" },
  ]);

  const getExpiryBadge = expiry => {
    if(!expiry) return <span className="text-gray-500">N/A</span>;
    const today = new Date();
    const expDate = new Date(expiry);
    if(expDate < today) return <span className="bg-red-200 text-red-800 px-2 py-1 rounded-full text-sm">Expired</span>;
    return <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-sm">{expiry}</span>;
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-600">Manage Inventory</h2>
      <div className="bg-white shadow-md rounded-xl p-4 overflow-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-blue-50">
              <th className="p-3 text-left font-semibold">Item Name</th>
              <th className="p-3 text-left font-semibold">Quantity</th>
              <th className="p-3 text-left font-semibold">Expiry</th>
              <th className="p-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, idx) => (
              <tr key={idx} className="border-b hover:bg-blue-50 transition">
                <td className="p-3">{item.itemName}</td>
                <td className="p-3">{item.quantity}</td>
                <td className="p-3">{getExpiryBadge(item.expiry)}</td>
                <td className="p-3 space-x-2">
                  <button className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition">Edit</button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageInventory;
