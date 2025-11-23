import { Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Home } from "./pages/Home";
import { AddDrink } from "./pages/AddDrink";
import { PreparedDrinks } from "./pages/PreparedDrinks";
import { DrinkDetail } from "./pages/DrinkDetail";
import { EditDrink } from "./pages/EditDrink";

function App() {
  return (
    <div>
      <Header />

      <Routes>
        {/* Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protegidas */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add"
          element={
            <ProtectedRoute>
              <AddDrink />
            </ProtectedRoute>
          }
        />

        <Route
          path="/prepared"
          element={
            <ProtectedRoute>
              <PreparedDrinks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/drinks/:id"
          element={
            <ProtectedRoute>
              <DrinkDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/drinks/:id/edit"
          element={
            <ProtectedRoute>
              <EditDrink />
            </ProtectedRoute>
          }
        />

        {/* Cualquier otra ruta manda a Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
