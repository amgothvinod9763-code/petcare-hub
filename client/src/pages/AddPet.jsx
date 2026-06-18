import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddPet() {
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

  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      let imageUrl = "";

      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        const uploadResponse = await API.post(
          "/upload",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        imageUrl =
          uploadResponse.data.imageUrl;
      }

      await API.post(
        "/pets",
        {
          name,
          species,
          breed,
          age,
          gender,
          image: imageUrl,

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

      alert("Pet added successfully");
      navigate("/my-pets");
    } catch (error) {
      console.log(error);
      alert("Failed to add pet");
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
        <h1>🐾 Add Pet</h1>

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
            placeholder="Pet Location"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          />

          <br />
          <br />

          <textarea
            placeholder="Pet Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            rows="4"
            cols="50"
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Owner Contact Number"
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
            placeholder="Adoption Fee (₹)"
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
            Vaccinated:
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

          <input
            type="file"
            onChange={(e) =>
              setImage(
                e.target.files[0]
              )
            }
          />

          <br />
          <br />

          <button type="submit">
            Add Pet
          </button>
        </form>
      </div>
    </>
  );
}

export default AddPet;