import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [myPets, setMyPets] = useState(0);
  const [myRequests, setMyRequests] =
    useState(0);
  const [approved, setApproved] =
    useState(0);
  const [pending, setPending] =
    useState(0);

  useEffect(() => {
    loadUserStats();
  }, []);

  const loadUserStats = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const petsRes = await API.get(
        "/pets",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const requestsRes = await API.get(
        "/adoptions/my-requests",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const myPetsOnly =
        petsRes.data.filter(
          (pet) =>
            pet.owner?._id === user.id
        );

      setMyPets(myPetsOnly.length);

      setMyRequests(
        requestsRes.data.length
      );

      setApproved(
        requestsRes.data.filter(
          (r) =>
            r.status === "Approved"
        ).length
      );

      setPending(
        requestsRes.data.filter(
          (r) =>
            r.status === "Pending"
        ).length
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          textAlign: "center",
        }}
      >
        <h1>
          Welcome to PetCare Hub 🐾
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              border:
                "1px solid gray",
              borderRadius:
                "10px",
              padding: "25px",
            }}
          >
            <h2>🐶 My Pets</h2>
            <h1>{myPets}</h1>
          </div>

          <div
            style={{
              border:
                "1px solid gray",
              borderRadius:
                "10px",
              padding: "25px",
            }}
          >
            <h2>
              📋 My Requests
            </h2>
            <h1>
              {myRequests}
            </h1>
          </div>

          <div
            style={{
              border:
                "1px solid gray",
              borderRadius:
                "10px",
              padding: "25px",
            }}
          >
            <h2>✅ Approved</h2>
            <h1>{approved}</h1>
          </div>

          <div
            style={{
              border:
                "1px solid gray",
              borderRadius:
                "10px",
              padding: "25px",
            }}
          >
            <h2>⏳ Pending</h2>
            <h1>{pending}</h1>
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
          <Link to="/pets">
            <button>
              🐾 Browse Pets
            </button>
          </Link>

          <Link to="/add-pet">
            <button>
              ➕ Add Pet
            </button>
          </Link>

          <Link to="/my-requests">
            <button>
              📋 My Requests
            </button>
          </Link>

          <Link to="/profile">
            <button>
              👤 My Profile
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Dashboard;