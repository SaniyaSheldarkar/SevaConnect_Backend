import React, { useState } from "react";
import Navigation from "./Navigation";
import PostRequirements from "./PostRequirements";
import ManageInventory from "./ManageInventory";
import PostCampaigns from "./PostCampaigns";
import ViewDonations from "./ViewDonations";

const NGODashboard = () => {
  const [activeTab, setActiveTab] = useState("PostRequirements");

  const renderComponent = () => {
    switch(activeTab) {
      case "PostRequirements": return <PostRequirements />;
      case "ManageInventory": return <ManageInventory />;
      case "PostCampaigns": return <PostCampaigns />;
      case "ViewDonations": return <ViewDonations />;
      default: return <PostRequirements />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6 overflow-auto">
        {renderComponent()}
      </main>
    </div>
  );
};

export default NGODashboard;
