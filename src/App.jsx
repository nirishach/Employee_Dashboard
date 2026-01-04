import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Auth/Login.jsx";
import Dashboard from "./components/Dashboard/Empdashboard.jsx";
import PrivateRoute from "./components/Common/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
