import { Link, useNavigate } from "react-router-dom";

export function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header
      style={{
        padding: "1rem",
        borderBottom: "1px solid #ddd",
        marginBottom: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1>Bebidas</h1>

      {user ? (
        <>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <Link to="/">Bebidas</Link>
            <Link to="/add">Agregar bebida</Link>
            <Link to="/prepared">Mis bebidas preparadas</Link>
          </nav>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
            }}
          >
            <span>Hola, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </>
      ) : (
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/login">Login</Link>
          <Link to="/register">Registro</Link>
        </nav>
      )}
    </header>
  );
}
