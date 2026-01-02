import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Board from "./pages/Board";
import ProtectedRoute from "./pages/ProtectedRoute";
import DbConnection from "./pages/DbConnection";
import ExtractPage from "./pages/ExtractPage";
import DataCleaning from "./pages/DataCleaning";
import UserProfileHeader from "./pages/UserProfileHeader";
import TaskDetails from "./pages/TaskDetails";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/board"
        element={
          <ProtectedRoute>
            <Board />
          </ProtectedRoute>
        }
      />
      <Route
        path="/connect"
        element={
          <ProtectedRoute>
            <DbConnection />
          </ProtectedRoute>
        }
      />
      <Route
        path="/extract"
        element={
          <ProtectedRoute>
            <ExtractPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clean"
        element={
          <ProtectedRoute>
            <DataCleaning />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <UserProfileHeader />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics/:id"
        element={
          <ProtectedRoute>
            <TaskDetails />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
