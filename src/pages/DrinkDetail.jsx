import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDrinkById, addPreparedDrink } from "../services/drinkService";

export function DrinkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [drink, setDrink] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await getDrinkById(id);
        setDrink(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  async function handleMarkPrepared() {
    try {
      await addPreparedDrink(id);
      alert("Bebida agregada a tus bebidas preparadas.");
    } catch (err) {
      alert(err.message);
    }
  }

  function handleEdit() {
    navigate(`/drinks/${id}/edit`);
  }

  if (loading) {
    return (
      <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
        <p>Cargando bebida...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  if (!drink) {
    return null;
  }

  const canEdit =
    currentUser &&
    drink.createdBy &&
    drink.createdBy._id === currentUser.id;

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
      <h2>{drink.name}</h2>

      {drink.imageUrl && (
        <img
          src={drink.imageUrl}
          alt={drink.name}
          style={{ width: "250px", height: "250px", objectFit: "cover" }}
        />
      )}

      <p style={{ marginTop: "1rem" }}>{drink.description}</p>

      <p>
        <strong>Ingredientes:</strong>{" "}
        {drink.ingredients && drink.ingredients.join(", ")}
      </p>

      <p>
        <strong>Pasos:</strong> {drink.steps}
      </p>

      <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
        {canEdit && <button onClick={handleEdit}>Editar</button>}

        <button onClick={handleMarkPrepared}>Marcar como preparada</button>

        <button onClick={() => navigate(-1)}>Volver</button>
      </div>
    </div>
  );
}
