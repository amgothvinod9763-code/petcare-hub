import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/auth/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/auth/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Manage Users 👥</h1>

        {users.map((user) => (
          <div
            key={user._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h3>{user.name}</h3>

            <p>{user.email}</p>

            <p>Role: {user.role}</p>

            <button
              onClick={() =>
                deleteUser(user._id)
              }
            >
              Delete User
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ManageUsers;