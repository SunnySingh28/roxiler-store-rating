import { useEffect, useState } from "react";
import API from "../api/axios";

function OwnerTable() {
  const [data, setData] = useState({
    averageRating: 0,
    ratings: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/stores/owner-dashboard");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold">
          Average Rating
        </h2>

        <p className="text-4xl text-blue-600 mt-3">
          ⭐ {data.averageRating}
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-5">
          Users Who Rated
        </h2>

        <div className="overflow-x-auto">
  <table className="w-full border-collapse text-center">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-3">User</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Store</th>
              <th className="border p-3">Rating</th>
            </tr>
          </thead>

          <tbody>
            {data.ratings.map((item, index) => (
              <tr key={index}>
                <td className="border p-3">
                  {item.user_name}
                </td>

                <td className="border p-3">
                  {item.email}
                </td>

                <td className="border p-3">
                  {item.store_name}
                </td>

                <td className="border p-3">
                  ⭐ {item.rating}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </>
  );
}

export default OwnerTable;