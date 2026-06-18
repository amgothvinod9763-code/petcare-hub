import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [vaccinated, setVaccinated] =
    useState(false);
  const [ownerPhone, setOwnerPhone] =
    useState("");
  const [adoptionFee, setAdoptionFee] =
    useState("");

  useEffect(() => {
    fetchPet();
  }, []);

  const fetchPet = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get(
        `/pets/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const pet = response.data;

      setName(pet.name || "");
      setSpecies(pet.species || "");
      setBreed(pet.breed || "");
      setAge(pet.age || "");
      setGender(pet.gender || "");

      setLocation(pet.location || "");
      setDescription(
        pet.description || ""
      );
      setVaccinated(
        pet.vaccinated || false
      );
      setOwnerPhone(
        pet.ownerPhone || ""
      );
      setAdoptionFee(
        pet.adoptionFee || ""
      );
    } catch (error) {
      console.log(error);
      alert("Failed to load pet");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/pets/${id}`,
        {
          name,
          species,
          breed,
          age,
          gender,
          location,
          description,
          vaccinated,
          ownerPhone,
          adoptionFee,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Pet updated successfully");

      navigate("/my-pets");
    } catch (error) {
      console.log(error);
      alert("Failed to update pet");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          maxWidth: "700px",
          margin: "auto",
        }}
      >
        <h1>✏️ Edit Pet</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Pet Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Species"
            value={species}
            onChange={(e) =>
              setSpecies(e.target.value)
            }
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Breed"
            value={breed}
            onChange={(e) =>
              setBreed(e.target.value)
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="Age (Months)"
            value={age}
            onChange={(e) =>
              setAge(e.target.value)
            }
          />

          <br />
          <br />

          <select
            value={gender}
            onChange={(e) =>
              setGender(e.target.value)
            }
          >
            <option value="">
              Select Gender
            </option>
            <option value="Male">
              Male
            </option>
            <option value="Female">
              Female
            </option>
          </select>

          <br />
          <br />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          />

          <br />
          <br />

          <textarea
            rows="4"
            cols="50"
            placeholder="Pet Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Owner Phone"
            value={ownerPhone}
            onChange={(e) =>
              setOwnerPhone(
                e.target.value
              )
            }
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="Adoption Fee"
            value={adoptionFee}
            onChange={(e) =>
              setAdoptionFee(
                e.target.value
              )
            }
          />

          <br />
          <br />

          <label>
            Vaccinated
            <input
              type="checkbox"
              checked={vaccinated}
              onChange={(e) =>
                setVaccinated(
                  e.target.checked
                )
              }
              style={{
                marginLeft: "10px",
              }}
            />
          </label>

          <br />
          <br />

          <button type="submit">
            Update Pet
          </button>
        </form>
      </div>
    </>
  );
}

export default EditPet;