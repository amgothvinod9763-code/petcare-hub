import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ManageAdoptions() {
  const [adoptions, setAdoptions] = useState([]);

  useEffect(() => {
    fetchAdoptions();
  }, []);

  const fetchAdoptions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/adoptions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAdoptions(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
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

      fetchAdoptions();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Manage Adoption Requests 🐾</h1>

        {adoptions.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid gray",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>🐶 {item.pet?.name}</h2>

<p>
  <strong>Breed:</strong>{" "}
  {item.pet?.breed}
</p>

<p>
  <strong>Species:</strong>{" "}
  {item.pet?.species}
</p>

<hr />

<p>
  <strong>Owner:</strong>{" "}
  {item.pet?.owner?.name}
</p>

<p>
  <strong>Owner Email:</strong>{" "}
  {item.pet?.owner?.email}
</p>

<hr />

<p>
  <strong>Requested By:</strong>{" "}
  {item.requester?.name}
</p>

<p>
  <strong>Requester Email:</strong>{" "}
  {item.requester?.email}
</p>

<p>
  <strong>Request Date:</strong>{" "}
  {new Date(item.createdAt).toLocaleDateString()}
</p>

            <p>
              <strong>Status:</strong>{" "}
              {item.status}
            </p>

            <button
              onClick={() =>
                updateStatus(
                  item._id,
                  "Approved"
                )
              }
              style={{
                marginRight: "10px",
              }}
            >
              Approve
            </button>

            <button
              onClick={() =>
                updateStatus(
                  item._id,
                  "Rejected"
                )
              }
            >
              Reject
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ManageAdoptions;