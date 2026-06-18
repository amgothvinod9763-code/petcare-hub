import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Profile() {
  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] =
    useState("");
  const [bio, setBio] = useState("");

  const [image, setImage] =
    useState(null);

  const [petsCount, setPetsCount] =
    useState(0);

  const [adoptionsCount,
    setAdoptionsCount] = useState(0);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const userResponse =
        await API.get("/auth/profile", {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        });

      const petsResponse =
        await API.get("/pets", {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        });

      const adoptionResponse =
        await API.get(
          "/adoptions/my-requests",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setUser(userResponse.data);

      setName(
        userResponse.data.name || ""
      );

      setEmail(
        userResponse.data.email || ""
      );

      setPhone(
        userResponse.data.phone || ""
      );

      setLocation(
        userResponse.data.location || ""
      );

      setBio(
        userResponse.data.bio || ""
      );

      setPetsCount(
        petsResponse.data.length
      );

      setAdoptionsCount(
        adoptionResponse.data.length
      );
    } catch (error) {
      console.log(error);
    }
  };

  const updateProfile = async (
    e
  ) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      let profileImage =
        user?.profileImage || "";

      if (image) {
        const formData =
          new FormData();

        formData.append(
          "image",
          image
        );

        const uploadResponse =
          await API.post(
            "/upload",
            formData,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        profileImage =
          uploadResponse.data.imageUrl;
      }

      await API.put(
        "/auth/profile",
        {
          name,
          email,
          phone,
          location,
          bio,
          profileImage,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert(
        "Profile Updated Successfully"
      );

      fetchProfile();
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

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
              "1px solid rgba(255,255,255,0.2)",
            borderRadius: "20px",
            padding: "30px",
            textAlign: "center",
          }}
        >
          <h1>👤 My Profile</h1>

          {user?.profileImage ? (
            <img
              src={`http://localhost:5000${user.profileImage}`}
              alt="profile"
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "20px",
              }}
            />
          ) : (
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="profile"
              style={{
                width: "150px",
                height: "150px",
                marginBottom: "20px",
              }}
            />
          )}

          <h2>{name}</h2>

          <p>{email}</p>

          <p>
            Role :
            {" "}
            <strong>
              {user?.role}
            </strong>
          </p>

          <p>
            Member Since :
            {" "}
            {user?.createdAt
              ? new Date(
                  user.createdAt
                ).toLocaleDateString()
              : "-"}
          </p>
        </div>

        <br />

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent:
              "space-between",
          }}
        >
          <div
            style={{
              flex: 1,
              border:
                "1px solid rgba(255,255,255,0.2)",
              padding: "20px",
              borderRadius: "15px",
              textAlign: "center",
            }}
          >
            <h2>🐾 Pets</h2>
            <h1>{petsCount}</h1>
          </div>

          <div
            style={{
              flex: 1,
              border:
                "1px solid rgba(255,255,255,0.2)",
              padding: "20px",
              borderRadius: "15px",
              textAlign: "center",
            }}
          >
            <h2>📩 Requests</h2>
            <h1>
              {adoptionsCount}
            </h1>
          </div>
        </div>

        <br />

        <div
          style={{
            border:
              "1px solid rgba(255,255,255,0.2)",
            borderRadius: "20px",
            padding: "30px",
          }}
        >
          <h2>
            ✏️ Edit Profile
          </h2>

          <form
            onSubmit={
              updateProfile
            }
          >
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
            />

            <br />
            <br />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) =>
                setPhone(
                  e.target.value
                )
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) =>
                setLocation(
                  e.target.value
                )
              }
            />

            <br />
            <br />

            <textarea
              rows="4"
              placeholder="Tell something about yourself..."
              value={bio}
              onChange={(e) =>
                setBio(
                  e.target.value
                )
              }
              style={{
                width: "100%",
              }}
            />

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

            <button
              type="submit"
            >
              Save Profile
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Profile;