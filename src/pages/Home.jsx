    import { useEffect, useState } from "react";
    import { useNavigate } from "react-router-dom";
    import { getDrinks, deleteDrink } from "../services/drinkService";

    export function Home() {
    const [drinks, setDrinks] = useState([]);
    const [ingredient, setIngredient] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem("user") || "null");

    async function loadDrinks(text = "") {
        try {
        setLoading(true);
        setError("");
        const data = await getDrinks(text);
        const ordered = [...data].sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
        );

        setDrinks(ordered);

        } catch (err) {
        setError(err.message);
        } finally {
        setLoading(false);
        }
    }

    useEffect(() => {
        loadDrinks();
    }, []);

    function handleFilter(e) {
        e.preventDefault();
        loadDrinks(ingredient);
    }

    function handleClearFilter() {
        setIngredient("");
        loadDrinks("");
    }

    async function handleDelete(id) {
        const ok = window.confirm("¿Seguro que quieres eliminar esta bebida?");
        if (!ok) return;

        try {
        await deleteDrink(id);
        loadDrinks(ingredient);
        } catch (err) {
        alert(err.message);
        }
    }

    function handleDetail(id) {
        navigate(`/drinks/${id}`);
    }

    return (
        <div style={{ maxWidth: "900px", margin: "2rem auto" }}>
        <h2>Listado de bebidas</h2>

        <form
            onSubmit={handleFilter}
            style={{
            margin: "1rem 0 2rem",
            display: "flex",
            gap: "0.5rem",
            alignItems: "center",
            }}
        >
            <label>Buscar por ingrediente:</label>
            <input
            type="text"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            placeholder="ej: café, limón..."
            style={{ flex: 1, padding: "0.4rem" }}
            />
            <button type="submit">Filtrar</button>
            <button type="button" onClick={handleClearFilter}>
            Limpiar
            </button>
        </form>

        {loading && <p>Cargando bebidas...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && drinks.length === 0 && !error && (
            <p>No hay bebidas para mostrar.</p>
        )}

        <div style={{ display: "grid", gap: "1rem" }}>
            {drinks.map((drink) => (
            <div
                key={drink._id}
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
                    style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />
                )}

                <div style={{ flex: 1 }}>
                <h3>{drink.name}</h3>
                <p>{drink.description}</p>
                <p>
                    <strong>Ingredientes:</strong>{" "}
                    {drink.ingredients && drink.ingredients.join(", ")}
                </p>

                <div
                    style={{
                    marginTop: "0.5rem",
                    display: "flex",
                    gap: "0.5rem",
                    }}
                >
                    <button onClick={() => handleDetail(drink._id)}>Detalle</button>

                    {currentUser &&
                    drink.createdBy &&
                    drink.createdBy._id === currentUser.id && (
                        <button onClick={() => handleDelete(drink._id)}>
                        Eliminar
                        </button>
                    )}
                </div>
                </div>
            </div>
            ))}
        </div>
        </div>
    );
    }
