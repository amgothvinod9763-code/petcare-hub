import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function MyPets() {
  const [pets, setPets] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    fetchMyPets();
  }, []);

  const fetchMyPets = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await API.get(
        "/pets",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const myPets =
        res.data.filter(
          (pet) =>
            pet.owner?._id === user.id
        );

      setPets(myPets);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePet = async (id) => {
    try {
      const token =
        localStorage.getItem("token");

      await API.delete(
        `/pets/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Pet deleted");

      fetchMyPets();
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
        }}
      >
        <h1>🐶 My Pets</h1>

        {pets.length === 0 ? (
          <h3>
            You haven't added any pets
          </h3>
        ) : (
          pets.map((pet) => (
            <div
              key={pet._id}
              style={{
                border:
                  "1px solid gray",
                borderRadius:
                  "10px",
                padding: "20px",
                marginBottom:
                  "20px",
              }}
            >
              {pet.image && (
                <img
                  src={`http://localhost:5000${pet.image}`}
                  alt={pet.name}
                  width="200"
                />
              )}

              <h2>{pet.name}</h2>

              <p>
                Species:
                {" "}
                {pet.species}
              </p>

              <p>
                Breed:
                {" "}
                {pet.breed}
              </p>

              <p>
                Status:
                {" "}
                {pet.status}
              </p>

              <Link
                to={`/edit-pet/${pet._id}`}
              >
                <button>
                  Edit
                </button>
              </Link>

              <button
                onClick={() =>
                  deletePet(
                    pet._id
                  )
                }
                style={{
                  marginLeft:
                    "10px",
                }}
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

export default MyPets;