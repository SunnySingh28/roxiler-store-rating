import { useEffect, useState } from "react";
import API from "../api/axios";

function StoresTable() {
  const [stores, setStores] = useState([]);

  const [filters, setFilters] = useState({
  name: "",
  email: "",
  address: "",
  role: "",
});

  const [sort, setSort] = useState("id");
  const [order, setOrder] = useState("asc");
  
  useEffect(() => {
    fetchStores();
  }, [filters, sort, order]);

  const fetchStores = async () => {
    try {
      const res = await API.get("/admin/stores", {
  params: {
    ...filters,
    sort,
    order,
  },
});
      setStores(res.data.stores);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow mt-8 p-5">
      <h2 className="text-2xl font-semibold mb-4">
        Stores
      </h2>

      <div className="flex items-center gap-3 mb-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1">
  <input
    type="text"
    placeholder="Store Name"
    value={filters.name}
    onChange={(e) =>
      setFilters({ ...filters, name: e.target.value })
    }
    className="border rounded-lg p-2 "
  />

  <input
    type="text"
    placeholder="Email"
    value={filters.email}
    onChange={(e) =>
      setFilters({ ...filters, email: e.target.value })
    }
    className="border rounded-lg p-2 "
  />

  <input
    type="text"
    placeholder="Address"
    value={filters.address}
    onChange={(e) =>
      setFilters({ ...filters, address: e.target.value })
    }
    className="border rounded-lg p-2 "
  />
</div>
  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    className="border rounded-lg p-2"
  >
    <option value="id">ID</option>
    <option value="name">Store Name</option>
    <option value="email">Email</option>
    <option value="address">Address</option>
  </select>

  <select
    value={order}
    onChange={(e) => setOrder(e.target.value)}
    className="border rounded-lg p-2"
  >
    <option value="asc">Ascending</option>
    <option value="desc">Descending</option>
  </select>

</div>

      <div className="overflow-x-auto">
  <table className="w-full border-collapse text-center">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-3">ID</th>
            <th className="border p-3">Store</th>
            <th className="border p-3">Email</th>
            <th className="border p-3">Owner</th>
            <th className="border p-3">Address</th>
            <th className="border p-3">Rating</th>
          </tr>
        </thead>

        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td className="border p-3">{store.id}</td>
              <td className="border p-3">{store.name}</td>
              <td className="border p-3">{store.email}</td>
              <td className="border p-3">{store.owner_name}</td>
              <td className="border p-3">{store.address}</td>
              <td className="border p-3">
                {store.average_rating ?? "Not Rated"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

export default StoresTable;