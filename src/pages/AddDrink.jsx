import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDrink } from "../services/drinkService";

export function AddDrink() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !description.trim() || !ingredients.trim() || !steps.trim()) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    const ingredientsArray = ingredients.split(",").map((item) => item.trim());

    try {
      setLoading(true);

      await createDrink({
        name,
        description,
        ingredients: ingredientsArray,
        steps,
        imageUrl,
      });

      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h2>Agregar bebida</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <label>
          Nombre:
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label>
          Descripción:
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label>
          Ingredientes (separados por coma):
          <input
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
        </label>

        <label>
          Pasos:
          <textarea value={steps} onChange={(e) => setSteps(e.target.value)} />
        </label>

        <label>
          Imagen (URL):
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Agregar"}
        </button>
      </form>
    </div>
  );
}
