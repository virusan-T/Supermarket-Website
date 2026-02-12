import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";  // Import Header
import ItemList from "./Components/ItemList";
import AddList from "./Components/AddList";
import UpdateList from "./Components/UpdateList";
import Dashboard from "./Components/Dashboard";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import PrivateRoute from "./Components/PrivateRoute";  // Import the PrivateRoute

import "./App.css";

function Layout() {
  const location = window.location.pathname; // Use window.location for direct path checking

  return (
    <>
      {/* Conditionally render Header for non-login and non-signup pages */}
      {location !== "/login" && location !== "/signup" && <Header />}
      
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/item" element={<ItemList />} />
          <Route path="/add" element={<AddList />} />
          <Route path="/update/:id" element={<UpdateList />} />
        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;



