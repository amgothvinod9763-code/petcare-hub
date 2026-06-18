import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Adoptions() {
  const [adoptions, setAdoptions] = useState([]);
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    fetchAdoptions();

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (user) {
      setUserRole(user.role);
    }
  }, []);

  const fetchAdoptions = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get(
        "/adoptions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAdoptions(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load requests");
    }
  };

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/adoptions/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(`Request ${status}`);

      fetchAdoptions();
    } catch (error) {
      console.log(error);
      alert("Failed to update request");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <h1>
          📋 Adoption Requests
        </h1>

        {adoptions.length === 0 ? (
          <h3>No requests found</h3>
        ) : (
          adoptions.map((adoption) => (
            <div
              key={adoption._id}
              style={{
                border:
                  "1px solid #ccc",
                borderRadius:
                  "12px",
                padding: "20px",
                marginBottom:
                  "20px",
              }}
            >
              <h2>
                🐶{" "}
                {adoption.pet?.name}
              </h2>

              <p>
                <strong>
                  Species:
                </strong>{" "}
                {
                  adoption.pet
                    ?.species
                }
              </p>

              <p>
                <strong>
                  Breed:
                </strong>{" "}
                {
                  adoption.pet
                    ?.breed
                }
              </p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                <span
                  style={{
                    color:
                      adoption.status ===
                      "Approved"
                        ? "green"
                        : adoption.status ===
                          "Rejected"
                        ? "red"
                        : "orange",
                    fontWeight:
                      "bold",
                  }}
                >
                  {
                    adoption.status
                  }
                </span>
              </p>

              <hr />

              <h3>
                👤 Applicant
                Information
              </h3>

              <p>
                <strong>
                  Name:
                </strong>{" "}
                {
                  adoption
                    .requester
                    ?.name
                }
              </p>

              <p>
                <strong>
                  Email:
                </strong>{" "}
                {
                  adoption
                    .requester
                    ?.email
                }
              </p>

              <p>
                <strong>
                  Phone:
                </strong>{" "}
                {adoption.phone ||
                  "Not Provided"}
              </p>

              <p>
                <strong>
                  Address:
                </strong>{" "}
                {adoption.address ||
                  "Not Provided"}
              </p>

              <p>
                <strong>
                  Reason:
                </strong>{" "}
                {adoption.message ||
                  "No message"}
              </p>

              <p>
                <strong>
                  Requested On:
                </strong>{" "}
                {new Date(
                  adoption.createdAt
                ).toLocaleDateString()}
              </p>

              {userRole ===
                "admin" &&
                adoption.status ===
                  "Pending" && (
                  <div
                    style={{
                      marginTop:
                        "15px",
                    }}
                  >
                    <button
                      onClick={() =>
                        updateStatus(
                          adoption._id,
                          "Approved"
                        )
                      }
                    >
                      ✅ Approve
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          adoption._id,
                          "Rejected"
                        )
                      }
                      style={{
                        marginLeft:
                          "10px",
                      }}
                    >
                      ❌ Reject
                    </button>
                  </div>
                )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Adoptions;