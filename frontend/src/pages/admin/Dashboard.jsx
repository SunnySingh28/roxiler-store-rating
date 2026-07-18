import { useEffect, useState } from "react";
import API from "../../api/axios";
import Navbar from "../../components/Navbar";
import DashboardCard from "../../components/DashboardCard";
import UsersTable from "../../components/UsersTable";
import StoresTable from "../../components/StoresTable";
import AddUser from "../../components/AddUser";
import AddStore from "../../components/AddStore";
import Button from "../../components/Button";
import Modal from "../../components/Modal";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [loading, setLoading] = useState(true);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/admin/dashboard");

      const data = res.data.dashboard;

   setStats({
       totalUsers: data.totalUsers,
       totalStores: data.totalStores,
       totalRatings: data.totalRatings,
    });
    } catch (err) {
      console.error(err);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard
            title="Total Users"
            value={stats.totalUsers}
          />

          <DashboardCard
            title="Total Stores"
            value={stats.totalStores}
          />

          <DashboardCard
            title="Total Ratings"
            value={stats.totalRatings}
          />
        </div>
         <div className="flex gap-4 my-8">
        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowUserModal(true)}
        >
          + Add User
        </Button>

        <Button
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setShowStoreModal(true)}
        >
          + Add Store
        </Button>
      </div>

        <UsersTable />
        <StoresTable />

        <Modal
  isOpen={showUserModal}
  title="Add User"
  onClose={() => setShowUserModal(false)}
>
  <AddUser />
</Modal>

<Modal
  isOpen={showStoreModal}
  title="Add Store"
  onClose={() => setShowStoreModal(false)}
>
  <AddStore />
</Modal>

      </div>
    </>
  );
}

export default Dashboard;