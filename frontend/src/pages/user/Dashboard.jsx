import Navbar from "../../components/Navbar";
import UserStoresTable from "../../components/UserStoresTable";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">
          User Dashboard
        </h1>

        <UserStoresTable />
      </div>
    </>
  );
}

export default Dashboard;