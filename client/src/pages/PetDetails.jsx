import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function PetDetails() {
  const { id } = useParams();

  const [pet, setPet] = useState(null);
  const [adopter, setAdopter] =
    useState(null);
  const [similarPets, setSimilarPets] =
    useState([]);

  const [phone, setPhone] = useState("");
  const [address, setAddress] =
    useState("");
  const [message, setMessage] =
    useState("");

  useEffect(() => {
    fetchPet();
  }, []);

  const fetchPet = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response = await API.get(
        `/pets/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPet(response.data);

      const adoptionRes =
        await API.get(
          `/adoptions/pet/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      setAdopter(adoptionRes.data);

      const allPets = await API.get(
        "/pets",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const similar =
        allPets.data.filter(
          (item) =>
            item.species ===
              response.data.species &&
            item._id !==
              response.data._id
        );

      setSimilarPets(similar.slice(0, 3));
    } catch (error) {
      console.log(error);
      alert("Failed to load pet");
    }
  };

  const adoptPet = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await API.post(
        "/adoptions",
        {
          petId: pet._id,
          phone,
          address,
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "Adoption request sent"
      );

      setPhone("");
      setAddress("");
      setMessage("");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data
          ?.message ||
          "Failed to adopt pet"
      );
    }
  };

  if (!pet) {
    return (
      <>
        <Navbar />
        <div
          style={{
            padding: "30px",
          }}
        >
          Loading...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
          padding: "30px",
        }}
      >
        <div
          style={{
            border:
              "1px solid gray",
            borderRadius: "15px",
            padding: "25px",
          }}
        >
          <h1>{pet.name}</h1>

          {pet.image && (
            <img
              src={`http://localhost:5000${pet.image}`}
              alt={pet.name}
              style={{
                width: "100%",
                maxWidth: "500px",
                height: "350px",
                objectFit: "cover",
                borderRadius:
                  "12px",
              }}
            />
          )}

          <h2>
            Pet Information
          </h2>

          <p>
            <strong>Name:</strong>{" "}
            {pet.name}
          </p>

          <p>
            <strong>Breed:</strong>{" "}
            {pet.breed}
          </p>

          <p>
            <strong>
              Species:
            </strong>{" "}
            {pet.species}
          </p>

          <p>
            <strong>Age:</strong>{" "}
            {pet.age} Months
          </p>

          <p>
            <strong>
              Gender:
            </strong>{" "}
            {pet.gender}
          </p>

          <p>
            <strong>Owner:</strong>{" "}
            {pet.owner?.name ||
              "Unknown"}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {pet.ownerPhone ||
              "Not Added"}
          </p>

          <p>
            <strong>
              Location:
            </strong>{" "}
            {pet.location ||
              "Not Added"}
          </p>

          <p>
            <strong>
              Description:
            </strong>{" "}
            {pet.description ||
              "No description"}
          </p>

          <p>
            <strong>
              Vaccinated:
            </strong>{" "}
            {pet.vaccinated
              ? "✅ Yes"
              : "❌ No"}
          </p>

          <p>
            <strong>
              Adoption Fee:
            </strong>{" "}
            ₹
            {pet.adoptionFee ||
              0}
          </p>

          <p>
            <strong>
              Date Added:
            </strong>{" "}
            {new Date(
              pet.createdAt
            ).toLocaleDateString()}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {pet.status ===
            "Available"
              ? "🟢 Available"
              : "🔴 Adopted"}
          </p>

          {pet.status ===
            "Adopted" &&
            adopter && (
              <>
                <hr />

                <h2>
                  🎉 Adoption
                  Completed
                </h2>

                <p>
                  <strong>
                    Adopted By:
                  </strong>{" "}
                  {
                    adopter
                      .requester
                      ?.name
                  }
                </p>

                <p>
                  <strong>
                    Email:
                  </strong>{" "}
                  {
                    adopter
                      .requester
                      ?.email
                  }
                </p>

                <p>
                  <strong>
                    Adoption
                    Date:
                  </strong>{" "}
                  {new Date(
                    adopter.approvedAt
                  ).toLocaleDateString()}
                </p>
              </>
            )}

          <hr />

          {pet.status ===
          "Available" ? (
            <>
              <h2>
                🐾 Adoption
                Request
              </h2>

              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value
                  )
                }
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom:
                    "10px",
                }}
              />

              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) =>
                  setAddress(
                    e.target.value
                  )
                }
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom:
                    "10px",
                }}
              />

              <textarea
                placeholder="Why do you want this pet?"
                value={message}
                onChange={(e) =>
                  setMessage(
                    e.target.value
                  )
                }
                rows="4"
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom:
                    "15px",
                }}
              />

              <button
                onClick={adoptPet}
              >
                🐾 Send Adoption
                Request
              </button>
            </>
          ) : (
            <button disabled>
              Already Adopted
            </button>
          )}
        </div>

        <br />
        <br />

        <h2>🐶 Similar Pets</h2>

        {similarPets.length ===
        0 ? (
          <p>
            No similar pets
            available
          </p>
        ) : (
          similarPets.map(
            (item) => (
              <div
                key={item._id}
                style={{
                  border:
                    "1px solid gray",
                  padding:
                    "15px",
                  marginBottom:
                    "15px",
                  borderRadius:
                    "10px",
                }}
              >
                <h3>
                  {item.name}
                </h3>

                <p>
                  {item.breed}
                </p>

                <p>
                  {item.location ||
                    "Location not provided"}
                </p>
              </div>
            )
          )
        )}
      </div>
    </>
  );
}

export default PetDetails;