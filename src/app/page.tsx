"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "./lib/supabase-browser";

import ActivityChart from "./components/ActivityChart";
import CustomerTable from "./components/CustomerTable";
import AIAssistant from "./components/AIAssistant";


type StatCardProps = {
  title: string;
  value: string;
  description: string;
};

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h3 className="text-3xl font-bold mt-2">{value}</h3>
      <p className="text-green-600 text-sm mt-2">{description}</p>
    </div>
  );
}

export default function Home() {

  const router = useRouter();
const supabase = createClient();

  const [count, setCount] = useState(0);

  const [activeTab, setActiveTab] = useState("Dashboard");

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [showLogout, setShowLogout] = useState(false);


  const [userEmail, setUserEmail] = useState("Loading...");

useEffect(() => {
  const supabase = createClient();

  async function getUserEmail() {
    const { data: { user } } = await supabase.auth.getUser();

    setUserEmail(user?.email || "No email found");
  }

  getUserEmail();
}, []);

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
<aside
  className={`fixed md:relative top-0 left-0 z-50 h-screen w-64 bg-gray-900 text-white p-6 transform transition-transform duration-300 md:translate-x-0 ${
    isMenuOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>   

  <h1 className="text-2xl font-bold mb-10">InsightAI</h1>

        
<nav className="space-y-4">

  {["Dashboard", "Analytics", "Reports", "Settings"].map((item) => (
    <div
      key={item}
onClick={() => {
  setActiveTab(item);
  setIsMenuOpen(false);
}}
      className={`p-3 rounded-lg cursor-pointer ${
        activeTab === item
          ? "bg-blue-600"
          : "hover:bg-gray-800"
      }`}
    >
      {item}
    </div>
  ))}

</nav>


{/* Profile Section */}
<div className="absolute bottom-6 left-6 right-6 border-t border-gray-700 pt-5">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
      T
    </div>

    <div>
      <p className="text-sm font-semibold">Tapasi</p>
<p className="text-xs text-gray-400">{userEmail}</p>    </div>
  </div>

  <button
  onClick={() => setShowLogout(true)}
  className="text-sm text-red-400 mt-4 hover:text-red-300"
>
  Logout
</button>
</div>

      </aside>

      {isMenuOpen && (
  <div
    onClick={() => setIsMenuOpen(false)}
    className="fixed inset-0 bg-black/50 z-40 md:hidden"
  ></div>
)}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
  <button
    onClick={() => setIsMenuOpen(!isMenuOpen)}
    className="md:hidden bg-blue-600 text-white px-4 py-2 rounded-lg mb-4"
  >
    {isMenuOpen ? "Close Menu" : "Open Menu"}
  </button>
<h2 className="text-3xl font-bold text-gray-900">
  {activeTab}
</h2>       
 <p className="text-gray-500 mt-2">Welcome to InsightAI</p>

 {activeTab === "Dashboard" && (
  <>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <StatCard title="Total Users" value="12,450" description="+12% from last month" />
          <StatCard title="Revenue" value="$45,230" description="+8% from last month" />
          <StatCard title="Active Projects" value="28" description="+4 new projects" />
          <StatCard title="Growth Rate" value="24.8%" description="+5.2% this month" />
        </div>


        {/* Counter Section */}
<div className="bg-white p-6 rounded-xl shadow mt-8">
  <h2 className="text-xl font-bold">
    Visitor Counter
  </h2>

  <p className="text-3xl font-bold mt-4">
    {count}
  </p>

  <button
    onClick={() => setCount(count + 1)}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-4"
  >
    Increase Count
  </button>
</div>




        {/* Analytics Section */}
        <ActivityChart />
        <CustomerTable />
        <AIAssistant />

          </>
)}

{activeTab === "Analytics" && (
  <div className="bg-white p-6 rounded-xl shadow mt-8">
    <h2 className="text-2xl font-bold">Analytics</h2>
    <p className="text-gray-500 mt-2">
      View your website traffic and user activity.
    </p>
  </div>
)}

{activeTab === "Reports" && (
  <div className="bg-white p-6 rounded-xl shadow mt-8">
    <h2 className="text-2xl font-bold">Reports</h2>
    <p className="text-gray-500 mt-2">
      Generate and manage your business reports.
    </p>
  </div>
)}

{activeTab === "Settings" && (
  <div className="bg-white p-6 rounded-xl shadow mt-8">
    <h2 className="text-2xl font-bold">Settings</h2>
    <p className="text-gray-500 mt-2">
      Manage your application preferences.
    </p>
  </div>
)}
      </main>

      {/* Logout Confirmation Popup */}
{showLogout && (
  <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4">
    <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-sm">
      <h2 className="text-xl font-bold text-gray-900">
        Confirm Logout
      </h2>

      <p className="text-gray-500 mt-2">
        Are you sure you want to logout?
      </p>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setShowLogout(false)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700"
        >
          Cancel
        </button>

        <button
  onClick={async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    setShowLogout(false);
    router.replace("/login");
    router.refresh();
  }}
  className="px-4 py-2 rounded-lg bg-red-600 text-white"
>
  Confirm
</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
