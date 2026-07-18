import Navbar from "../../components/Navbar";
import OwnerTable from "../../components/OwnerTable";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">
          Owner Dashboard
        </h1>

        <OwnerTable />
      </div>
    </>
  );
}

export default Dashboard;