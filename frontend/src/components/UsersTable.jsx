import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function UsersTable() {
  const [users, setUsers] = useState([]);

  const [filters, setFilters] = useState({
  name: "",
  email: "",
  address: "",
  role: "",
});

  const [sort, setSort] = useState("id");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    fetchUsers();
  }, [filters, sort, order]);
  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users", {
  params: {
    ...filters,
     sort,
    order,
  },
  });
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow mt-8 p-5">
      <h2 className="text-2xl font-semibold mb-4">
  Users
</h2>

<div className="flex items-center gap-3 mb-4">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1">

  <input
    type="text"
    placeholder="Name"
    value={filters.name}
    onChange={(e) =>
      setFilters({ ...filters, name: e.target.value })
    }
    className="border rounded-lg p-2"
  />

  <input
    type="text"
    placeholder="Email"
    value={filters.email}
    onChange={(e) =>
      setFilters({ ...filters, email: e.target.value })
    }
    className="border rounded-lg p-2"
  />

  <input
    type="text"
    placeholder="Address"
    value={filters.address}
    onChange={(e) =>
      setFilters({ ...filters, address: e.target.value })
    }
    className="border rounded-lg p-2"
  />

  <select
    value={filters.role}
    onChange={(e) =>
      setFilters({ ...filters, role: e.target.value })
    }
    className="border rounded-lg p-2"
  >
    <option value="">All Roles</option>
    <option value="ADMIN">ADMIN</option>
    <option value="OWNER">OWNER</option>
    <option value="USER">USER</option>
  </select>

</div>

  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    className="border rounded-lg p-2"
  >
    <option value="id">ID</option>
    <option value="name">Name</option>
    <option value="email">Email</option>
    <option value="role">Role</option>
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
            <th className="border p-3">Name</th>
            <th className="border p-3">Email</th>
            <th className="border p-3">Role</th>
            <th className="border p-3">Address</th>
            <th className="border p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
            <td className="border p-3">{user.id}</td>
           <td className="border p-3">{user.name}</td>
           <td className="border p-3">{user.email}</td>
           <td className="border p-3">{user.role}</td>
           <td className="border p-3">{user.address}</td>

           <td className="border p-3 text-center">
       <Link
      to={`/admin/users/${user.id}`}
      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
    >
      View
    </Link>
  </td>
</tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

export default UsersTable;