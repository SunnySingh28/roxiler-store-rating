import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await API.get(`/admin/users/${id}`);
      setUser(res.data.user);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10 bg-white shadow rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6">
          User Details
        </h1>

        <div className="space-y-4">

          <p><strong>ID:</strong> {user.id}</p>

          <p><strong>Name:</strong> {user.name}</p>

          <p><strong>Email:</strong> {user.email}</p>

          <p><strong>Address:</strong> {user.address}</p>

          <p><strong>Role:</strong> {user.role}</p>

          {user.role === "OWNER" && (
            <p>
              <strong>Average Rating:</strong> ⭐ {user.average_rating}
            </p>
          )}

        </div>
      </div>
    </>
  );
}

export default UserDetails;