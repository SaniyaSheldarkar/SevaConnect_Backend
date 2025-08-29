import React, { useState } from "react";

const PostCampaigns = () => {
  const [form, setForm] = useState({ title: "", date: "", location: "", requiredItems: "" });
  const [campaigns, setCampaigns] = useState([]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setCampaigns([...campaigns, form]);
    setForm({ title: "", date: "", location: "", requiredItems: "" });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-4">Post Campaign / Drive</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <input type="date" name="date" value={form.date} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <input name="requiredItems" placeholder="Required Items" value={form.requiredItems} onChange={handleChange} className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"/>
          <button type="submit" className="md:col-span-2 py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-800 transition">Add Campaign</button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((camp, idx) => (
          <div key={idx} className="bg-white shadow-md p-4 rounded-xl hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">{camp.title}</h3>
            <p className="text-gray-600">Date: {camp.date}</p>
            <p className="text-gray-600">Location: {camp.location}</p>
            <p className="text-gray-600">Required: {camp.requiredItems}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostCampaigns;
