import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../../API/User/User";

const Navbar = () => {
  const { data, error, loading, callApi } = getCurrentUser();
  useEffect(() => {
    callApi();
  }, []);
  return (
    <div className="flex justify-between items-center p-6 border-b-1 border-gray-500 sticky w-full bg-white z-10 h-18">
      <div className="font-bold text-3xl">Logo</div>
      <div className="flex gap-6 font-poppins">
        <Link to={"/homepage"} className="text-lg">
          Home
        </Link>
        <div className="text-lg">Pages</div>
        <div className="text-lg">Product</div>
        <div className="text-lg">Blog</div>
        <div className="text-lg">Shop</div>
      </div>
      {error && (
        <div className="flex gap-4 text-lg">
          <Link to={"/login"}>Login</Link>
          <Link to={"/register"}>Register</Link>
        </div>
      )}
      {data && <div>{data.name}</div>}
    </div>
  );
};

export default Navbar;
