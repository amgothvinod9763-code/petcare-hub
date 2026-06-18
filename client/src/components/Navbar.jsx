import {
  Link,
  useNavigate,
} from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <nav
      style={{
        padding: "15px",
        background: "#222",
        display: "flex",
        gap: "20px",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      {user?.role === "admin" ? (
        <>
          <Link to="/admin">
            👑 Dashboard
          </Link>

          <Link to="/manage-users">
            👥 Users
          </Link>

          <Link to="/manage-pets">
            🐾 Pets
          </Link>

          <Link to="/manage-adoptions">
            📋 Requests
          </Link>

          <Link to="/profile">
            👤 Profile
          </Link>
        </>
      ) : (
        <>
          <Link to="/dashboard">
            🏠 Dashboard
          </Link>

          <Link to="/pets">
            🐾 Pets
          </Link>
          <Link to="/my-pets">
  🐶 My Pets
</Link>

          <Link to="/add-pet">
            ➕ Add Pet
          </Link>

          <Link to="/my-requests">
            📋 My Requests
          </Link>

          <Link to="/profile">
            👤 Profile
          </Link>
        </>
      )}

      <button
        onClick={logout}
        style={{
          marginLeft: "auto",
        }}
      >
        Logout
      </button>

      <span
        style={{
          color: "white",
        }}
      >
        {user?.name}
        {user?.role === "admin"
          ? " 👑"
          : ""}
      </span>
    </nav>
  );
}

export default Navbar;