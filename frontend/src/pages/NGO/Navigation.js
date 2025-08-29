import React from "react";

const Navigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { key: "PostRequirements", label: "Post Requirements" },
    { key: "ManageInventory", label: "Manage Inventory" },
    { key: "PostCampaigns", label: "Post Campaigns" },
    { key: "ViewDonations", label: "View Donations" }
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 shadow-md min-h-screen p-5">
      <h2 className="text-2xl font-bold text-blue-600 mb-8 text-center">NGO Dashboard</h2>
      <ul className="space-y-3">
        {tabs.map(tab => (
          <li key={tab.key}>
            <button
              onClick={() => setActiveTab(tab.key)}
              className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                activeTab === tab.key
                  ? "bg-blue-100 text-blue-700 shadow"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Navigation;
