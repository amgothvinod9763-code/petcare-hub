import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [stats, setStats] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get(
        "/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "25px",
    cursor: "pointer",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.1)",
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          👑 Admin Dashboard
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            marginBottom: "30px",
          }}
        >
          Manage Users, Pets and
          Adoption Requests
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          <div
            style={cardStyle}
            onClick={() =>
              navigate("/manage-users")
            }
          >
            <h2>👥 Total Users</h2>
            <h1>
              {stats.totalUsers || 0}
            </h1>
            <p>
              Click to manage users
            </p>
          </div>

          <div
            style={cardStyle}
            onClick={() =>
              navigate("/manage-pets")
            }
          >
            <h2>🐾 Total Pets</h2>
            <h1>
              {stats.totalPets || 0}
            </h1>
            <p>
              Click to manage pets
            </p>
          </div>

          <div
            style={cardStyle}
            onClick={() =>
              navigate(
                "/manage-adoptions"
              )
            }
          >
            <h2>📋 Requests</h2>
            <h1>
              {stats.totalRequests ||
                0}
            </h1>
            <p>
              Click to manage
              requests
            </p>
          </div>

          <div style={cardStyle}>
            <h2>✅ Approved</h2>
            <h1>
              {stats.approvedRequests ||
                0}
            </h1>
          </div>

          <div style={cardStyle}>
            <h2>⏳ Pending</h2>
            <h1>
              {stats.pendingRequests ||
                0}
            </h1>
          </div>

          <div style={cardStyle}>
            <h2>❌ Rejected</h2>
            <h1>
              {stats.rejectedRequests ||
                0}
            </h1>
          </div>
        </div>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent:
              "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() =>
              navigate("/manage-users")
            }
          >
            👥 Manage Users
          </button>

          <button
            onClick={() =>
              navigate("/manage-pets")
            }
          >
            🐾 Manage Pets
          </button>

          <button
            onClick={() =>
              navigate(
                "/manage-adoptions"
              )
            }
          >
            📋 Manage Adoptions
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;