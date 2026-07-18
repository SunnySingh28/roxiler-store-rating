import { useEffect, useState } from "react";
import API from "../api/axios";

function UserStoresTable() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadStores();
  }, [search]);
  const loadStores = async () => {
    try {
      const res =
  search.trim() === ""
    ? await API.get("/stores")
    : await API.get("/stores/search", {
        params: {
          search,
        },
      });

      setStores(res.data.stores);
    } catch (err) {
      console.log(err);
    }
  };

  const rateStore = async (storeId, rating) => {
    try {
      await API.post("/ratings", {
        store_id: storeId,
        rating: Number(rating),
      });

      alert("Rating Saved");

      loadStores();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-5">
    
     <div className="mb-4">
  <input
    type="text"
    placeholder="Search by Store Name or Address"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border rounded-lg p-2 w-80"
  />
</div>

      <div className="overflow-x-auto">
  <table className="w-full border-collapse text-center">

        <thead className="bg-gray-200">
  <tr>
    <th className="border p-3 text-center">Store</th>
    <th className="border p-3 text-center">Address</th>
    <th className="border p-3 text-center">Average</th>
    <th className="border p-3 text-center">Your Rating</th>
    <th className="border p-3 text-center">Rate</th>
  </tr>
</thead>

        <tbody>

          {stores.map((store) => (

            <tr key={store.id} className="hover:bg-gray-50">

  <td className="border p-3 text-center">
    {store.name}
  </td>

  <td className="border p-3 text-center">
    {store.address}
  </td>

  <td className="border p-3 text-center">
    {store.average_rating ?? "No Rating"}
  </td>

  <td className="border p-3 text-center">
    {store.user_rating ?? "-"}
  </td>

  <td className="border p-3 text-center">

                <select
  defaultValue=""
  className="border rounded px-2 py-1"
                  onChange={(e) =>
                    rateStore(store.id, e.target.value)
                  }
                >
                  <option value="">Rate</option>

                  <option value="1">1 ⭐</option>
                  <option value="2">2 ⭐</option>
                  <option value="3">3 ⭐</option>
                  <option value="4">4 ⭐</option>
                  <option value="5">5 ⭐</option>

                </select>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
      </div>
    </div>
  );
}

export default UserStoresTable;