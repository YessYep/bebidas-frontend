import { useEffect, useState } from "react";
import { getPreparedDrinks } from "../services/drinkService";

export function PreparedDrinks() {
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await getPreparedDrinks();
        setDrinks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto" }}>
      <h2>Bebidas que has preparado</h2>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && drinks.length === 0 && !error && (
        <p>Aún no has marcado ninguna bebida como preparada.</p>
      )}

      <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
        {drinks.map((item) => {
          const drink = item.drink || item;

          return (
            <div
              key={item._id || drink._id}
              style={{
                border: "1px solid #ddd",
                padding: "1rem",
                borderRadius: "4px",
                display: "flex",
                gap: "1rem",
              }}
            >
              {drink.imageUrl && (
                <img
                  src={drink.imageUrl}
                  alt={drink.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
              )}

              <div>
                <h3>{drink.name || "Bebida sin nombre"}</h3>
                {drink.description && <p>{drink.description}</p>}
                <p>
                  <strong>Ingredientes:</strong>{" "}
                  {Array.isArray(drink.ingredients)
                    ? drink.ingredients.join(", ")
                    : ""}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
