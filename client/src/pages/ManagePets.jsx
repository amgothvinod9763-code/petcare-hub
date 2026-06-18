import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ManagePets() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/pets", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPets(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePet = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/pets/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Pet deleted successfully");

      fetchPets();
    } catch (error) {
      console.log(error);
      alert("Failed to delete pet");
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
        <h1>Manage Pets 🐶</h1>

        {pets.length === 0 ? (
          <p>No pets found</p>
        ) : (
          pets.map((pet) => (
            <div
              key={pet._id}
              style={{
                border: "1px solid gray",
                borderRadius: "10px",
                padding: "20px",
                margin: "20px auto",
                width: "80%",
              }}
            >
              <h2>{pet.name}</h2>

              <p>
                <strong>Species:</strong>{" "}
                {pet.species}
              </p>

              <p>
                <strong>Breed:</strong>{" "}
                {pet.breed}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {pet.status}
              </p>

              <button
                onClick={() =>
                  window.location.href = `/edit-pet/${pet._id}`
                }
                style={{
                  marginRight: "10px",
                }}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deletePet(pet._id)
                }
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ManagePets;