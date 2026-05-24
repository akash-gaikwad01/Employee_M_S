import React from "react";
import Header from "../../Other/Header";
import CreateTask from "../../Other/CreateTask";
import AllTask from "../../Other/AllTask";
const AdminDashboard = () => {
  return (
    <div className="h-screen w-full p-10 bg-[#1c1c1c] text-white">
      
      <Header />

      <CreateTask/>
      <AllTask/>

    </div>
  );
};

export default AdminDashboard;