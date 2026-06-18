import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Pets from "./pages/Pets";
import AddPet from "./pages/AddPet";
import EditPet from "./pages/EditPet";
import Adoptions from "./pages/Adoptions";
import Profile from "./pages/Profile";
import PetDetails from "./pages/PetDetails";
import MyRequests from "./pages/MyRequests";

import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManagePets from "./pages/ManagePets";
import ManageAdoptions from "./pages/ManageAdoptions";
import MyPets from "./pages/MyPets";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* User Routes */}

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/pets"
        element={
          <PrivateRoute>
            <Pets />
          </PrivateRoute>
        }
      />

      <Route
        path="/add-pet"
        element={
          <PrivateRoute>
            <AddPet />
          </PrivateRoute>
        }
      />

      <Route
        path="/edit-pet/:id"
        element={
          <PrivateRoute>
            <EditPet />
          </PrivateRoute>
        }
      />

      <Route
        path="/pet/:id"
        element={
          <PrivateRoute>
            <PetDetails />
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />

      <Route
        path="/my-requests"
        element={
          <PrivateRoute>
            <MyRequests />
          </PrivateRoute>
        }
      />

      <Route
        path="/adoptions"
        element={
          <PrivateRoute>
            <Adoptions />
          </PrivateRoute>
        }
      />

      {/* Admin Routes */}

      <Route
        path="/admin"
        element={
          <PrivateRoute adminOnly>
            <AdminDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/manage-users"
        element={
          <PrivateRoute adminOnly>
            <ManageUsers />
          </PrivateRoute>
        }
      />

      <Route
        path="/manage-pets"
        element={
          <PrivateRoute adminOnly>
            <ManagePets />
          </PrivateRoute>
        }
      />

      <Route
        path="/manage-adoptions"
        element={
          <PrivateRoute adminOnly>
            <ManageAdoptions />
          </PrivateRoute>
        }
      />
      <Route
  path="/my-pets"
  element={
    <PrivateRoute>
      <MyPets />
    </PrivateRoute>
  }
/>
    </Routes>
    
  );
}

export default App;