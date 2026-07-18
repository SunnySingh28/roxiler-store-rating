import { useEffect, useState } from "react";
import API from "../api/axios";
import { toast } from "react-toastify";

function AddStore() {
  const [owners, setOwners] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });
 
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOwners();
  }, []);

  const fetchOwners = async () => {
    try {
      const res = await API.get("/admin/users?role=OWNER");
      setOwners(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/admin/stores", form);

      toast.success("Store Added Successfully");
      setForm({
        name: "",
        email: "",
        address: "",
        owner_id: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      id="add-store-section">

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4"
      >
        <input
          name="name"
          placeholder="Store Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Store Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="owner_id"
          value={form.owner_id}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Owner</option>

          {owners.map((owner) => (
            <option
              key={owner.id}
              value={owner.id}
            >
              {owner.name}
            </option>
          ))}
        </select>

        <textarea
          name="address"
          rows="3"
          placeholder="Store Address"
          value={form.address}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <button
  type="submit"
  disabled={loading}
  className={`rounded p-3 col-span-2 text-white transition ${
    loading
      ? "bg-green-400 cursor-not-allowed"
      : "bg-green-600 hover:bg-green-700"
  }`}
>
  {loading ? "Adding Store..." : "Add Store"}
</button>
      </form>
    </div>
  );
}

export default AddStore;