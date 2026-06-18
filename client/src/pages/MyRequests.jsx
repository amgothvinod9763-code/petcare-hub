import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await API.get(
        "/adoptions/my-requests"
      );

      setRequests(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load requests");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          padding: "30px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          📋 My Adoption Requests
        </h1>

        {requests.length === 0 ? (
          <h3
            style={{
              textAlign: "center",
            }}
          >
            No adoption requests found
          </h3>
        ) : (
          requests.map((request) => (
            <div
              key={request._id}
              style={{
                border:
                  "1px solid rgba(255,255,255,0.2)",
                borderRadius: "15px",
                padding: "25px",
                marginBottom: "25px",
              }}
            >
              <h2>
                🐾 {request.pet?.name}
              </h2>

              {request.pet?.image && (
                <img
                  src={`http://localhost:5000${request.pet.image}`}
                  alt={request.pet.name}
                  style={{
                    width: "250px",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginBottom: "15px",
                  }}
                />
              )}

              <p>
                <strong>
                  Species:
                </strong>{" "}
                {request.pet?.species}
              </p>

              <p>
                <strong>
                  Breed:
                </strong>{" "}
                {request.pet?.breed}
              </p>

              <p>
                <strong>Age:</strong>{" "}
                {request.pet?.age}
              </p>

              <p>
                <strong>
                  Request Date:
                </strong>{" "}
                {new Date(
                  request.createdAt
                ).toLocaleDateString()}
              </p>

              <hr />

              <h3>
                📍 Request Tracking
              </h3>

              <p>
                ✅ Adoption Request Sent
              </p>

              <p>
                ✅ Pet Owner Received
                Request
              </p>

              {request.status ===
                "Pending" && (
                <p>
                  🟡 Waiting For Admin
                  Approval
                </p>
              )}

              {request.status ===
                "Approved" && (
                <>
                  <p>
                    ✅ Admin Approved
                  </p>

                  <p>
                    ✅ Pet Marked
                    Adopted
                  </p>

                  <p>
                    🎉 Adoption
                    Completed
                  </p>
                </>
              )}

              {request.status ===
                "Rejected" && (
                <p>
                  ❌ Request
                  Rejected
                </p>
              )}

              <br />

              <h3>
                Status:
                {" "}
                <span
                  style={{
                    color:
                      request.status ===
                      "Approved"
                        ? "lightgreen"
                        : request.status ===
                          "Rejected"
                        ? "red"
                        : "orange",
                  }}
                >
                  {request.status}
                </span>
              </h3>

              {request.status ===
                "Approved" && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "20px",
                    border:
                      "1px solid green",
                    borderRadius:
                      "12px",
                  }}
                >
                  <h3>
                    🎉 Adoption
                    Approved
                  </h3>

                  <p>
                    <strong>
                      Owner:
                    </strong>{" "}
                    {
                      request.pet
                        ?.owner
                        ?.name
                    }
                  </p>

                  <p>
                    <strong>
                      Email:
                    </strong>{" "}
                    {
                      request.pet
                        ?.owner
                        ?.email
                    }
                  </p>

                  <p>
                    <strong>
                      Phone:
                    </strong>{" "}
                    {request.pet
                      ?.ownerPhone ||
                      "Not Available"}
                  </p>

                  <p>
                    <strong>
                      Location:
                    </strong>{" "}
                    {request.pet
                      ?.location ||
                      "Not Available"}
                  </p>

                  {request.approvedAt && (
                    <p>
                      <strong>
                        Approved
                        On:
                      </strong>{" "}
                      {new Date(
                        request.approvedAt
                      ).toLocaleDateString()}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default MyRequests;