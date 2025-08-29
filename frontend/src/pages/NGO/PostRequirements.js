import React, { useState } from "react";

const PostRequirements = () => {
  const [form, setForm] = useState({ itemName: "", quantity: "", urgency: "Low", expiry: "" });
  const [requirements, setRequirements] = useState([]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setRequirements([...requirements, form]);
    setForm({ itemName: "", quantity: "", urgency: "Low", expiry: "" });
  };

  const getBadgeColor = urgency => {
    if(urgency === "High") return "bg-red-200 text-red-800";
    if(urgency === "Medium") return "bg-yellow-200 text-yellow-800";
    return "bg-green-200 text-green-800";
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-blue-600 mb-4">Post Requirements</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="itemName" placeholder="Item Name" value={form.itemName} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <input name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <select name="urgency" value={form.urgency} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <input type="date" name="expiry" value={form.expiry} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <button type="submit" className="md:col-span-2 py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-800 transition">Add Requirement</button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold mb-4">Posted Requirements</h3>
        <div className="grid gap-4">
          {requirements.map((req, idx) => (
            <div key={idx} className="flex justify-between items-center p-4 border rounded-lg hover:shadow transition">
              <div>
                <p className="font-medium">{req.itemName} - {req.quantity}</p>
                {req.expiry && <p className="text-gray-500 text-sm">Expiry: {req.expiry}</p>}
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getBadgeColor(req.urgency)}`}>{req.urgency}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostRequirements;
