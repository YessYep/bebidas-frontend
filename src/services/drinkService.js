const API_URL = "https://bebidas-backend-v1no.onrender.com/api";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Obtener todas las bebidas (con o sin filtro por ingrediente)
export async function getDrinks(ingredient = "") {
  let url = `${API_URL}/drinks`;

  if (ingredient.trim() !== "") {
    url += `?ingredient=${encodeURIComponent(ingredient.trim())}`;
  }

  const res = await fetch(url, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al obtener las bebidas");
  }

  return data;
}

// Obtener una bebida por id (para la vista de detalle / editar)
export async function getDrinkById(id) {
  const res = await fetch(`${API_URL}/drinks/${id}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al obtener la bebida");
  }

  return data;
}

// Crear bebida
export async function createDrink(drinkData) {
  const res = await fetch(`${API_URL}/drinks`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(drinkData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al crear la bebida");
  }

  return data;
}

// Actualizar bebida
export async function updateDrink(id, drinkData) {
  const res = await fetch(`${API_URL}/drinks/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(drinkData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al actualizar la bebida");
  }

  return data;
}

// Eliminar bebida
export async function deleteDrink(id) {
  const res = await fetch(`${API_URL}/drinks/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al eliminar la bebida");
  }

  return data;
}

// Obtener bebidas preparadas del usuario
export async function getPreparedDrinks() {
  const res = await fetch(`${API_URL}/prepared`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Error al obtener tus bebidas preparadas");
  }

  return data;
}

// Marcar una bebida como preparada
export async function addPreparedDrink(drinkId) {
  const res = await fetch(`${API_URL}/prepared/${drinkId}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  let data;

  try {
    data = await res.json();
  } catch (e) {
    const text = await res.text();
    data = { message: text };
  }

  if (!res.ok) {
    throw new Error(
      data.message || "Error al marcar la bebida como preparada"
    );
  }

  return data;
}

