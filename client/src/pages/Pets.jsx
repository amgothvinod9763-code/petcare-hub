import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Pets() {
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState("");
  const [speciesFilter, setSpeciesFilter] =
    useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const fetchPets = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/pets", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPets(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      console.log(error);
      alert("Failed to load pets");
      setPets([]);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const adoptPet = async (petId) => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/adoptions",
        { petId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Adoption request sent");
      fetchPets();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to adopt pet"
      );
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

      alert(
        error.response?.data?.message ||
          "Failed to delete pet"
      );
    }
  };

  const filteredPets = pets.filter((pet) => {
    const matchesSearch =
      pet.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      false;

    const matchesSpecies =
      speciesFilter === "" ||
      pet.species?.toLowerCase() ===
        speciesFilter.toLowerCase();

    return (
      matchesSearch &&
      matchesSpecies
    );
  });

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>All Pets</h1>

        <input
          type="text"
          placeholder="Search Pet Name"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={speciesFilter}
          onChange={(e) =>
            setSpeciesFilter(
              e.target.value
            )
          }
          style={{
            marginLeft: "10px",
          }}
        >
          <option value="">
            All Species
          </option>

          <option value="Dog">
            Dog
          </option>

          <option value="Cat">
            Cat
          </option>

          <option value="Bird">
            Bird
          </option>
        </select>

        <br />
        <br />

        {filteredPets.length === 0 ? (
          <h3>No pets found</h3>
        ) : (
          filteredPets.map((pet) => (
            <div
              key={pet._id}
              style={{
                border:
                  "1px solid gray",
                padding: "20px",
                marginBottom:
                  "20px",
                borderRadius:
                  "10px",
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
                <strong>
                  Species:
                </strong>{" "}
                {pet.species}
              </p>

              <p>
                <strong>
                  Breed:
                </strong>{" "}
                {pet.breed}
              </p>

              <p>
                <strong>
                  Age:
                </strong>{" "}
                {pet.age}
              </p>

              <p>
                <strong>
                  Gender:
                </strong>{" "}
                {pet.gender}
              </p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                {pet.status ||
                  "Available"}
              </p>

              {pet.owner && (
                <p>
                  <strong>
                    Owner:
                  </strong>{" "}
                  {
                    pet.owner
                      .name
                  }
                </p>
              )}

              <button
                onClick={() =>
                  adoptPet(
                    pet._id
                  )
                }
              >
                Adopt
              </button>

              {(user?.role ===
                "admin" ||
                pet.owner?._id ===
                  user?.id) && (
                <>
                  <Link
                    to={`/edit-pet/${pet._id}`}
                  >
                    <button
                      style={{
                        marginLeft:
                          "10px",
                      }}
                    >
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
                </>
              )}

              <Link
                to={`/pet/${pet._id}`}
              >
                <button
                  style={{
                    marginLeft:
                      "10px",
                  }}
                >
                  View Details
                </button>
              </Link>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Pets;