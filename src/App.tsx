import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"; // ✅ use react-router-dom, not react-router
import Navbar from "./Components/Navbar/Navbar";
import LoginPage from "./Pages/LoginPage/LoginPage";
import RegisterPage from "./Pages/LoginPage/RegisterPage";
import ForgetPasswordPage from "./Pages/LoginPage/ForgetPasswordPage";
import UpdatePassword from "./Components/Login/updatePassword";
import HomePage from "./Pages/HomePage/HomePage";
import Products from "./Pages/ProductPage/Product";
import AdminPage from "./Pages/AdminPage/AdminPage";
import ProductForm from "./Components/Admin/ProductForm";

// ✅ Create a separate component that uses useLocation inside BrowserRouter
const AppContent = () => {
  const [currentPage, setCurrentPage] = useState("/");
  const location = useLocation();

  useEffect(() => {
    setCurrentPage(location.pathname);
  }, [location]);

  return (
    <div className="h-screen">
      {/* Hide Navbar only on Admin Page */}
      {currentPage !== "/admin-page" && <Navbar />}

      <div className={currentPage !== "/admin-page" ? `mt-18` : ""}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forget" element={<ForgetPasswordPage />} />
          <Route path="/reset-password" element={<UpdatePassword />} />
          <Route path="/homepage" element={<HomePage />} />
          <Route path="/product/:id" element={<Products />} />
          <Route path="/admin-page" element={<AdminPage />} />
          <Route path="/add-product" element={<ProductForm />} />
        </Routes>
      </div>
    </div>
  );
};

// ✅ Wrap AppContent inside BrowserRouter
const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
