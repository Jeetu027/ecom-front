import React, { useEffect } from "react";
import { getAllProducts } from "../../API/Product/Product";
import { Link, useNavigate } from "react-router-dom";
import Section1 from "../Homepage/Section1";
import { getCurrentUser } from "../../API/User/User";

const HomePage = () => {
  const { data: newData, callApi: userApi } = getCurrentUser();
  const navigator = useNavigate();

  // call the API on mount
  useEffect(() => {
    userApi();
  }, []);

  // redirect when newData updates
  useEffect(() => {
    if (newData && newData.role !== "admin") {
      navigator("/homepage");
    }
  }, [newData]);

  return (
    <>
      <div className="flex justify-between items-center p-7">
        <div className="text-xl font-semibold">Admin Panel</div>

        <div className="flex gap-4 items-center">
          <Link
            to="/add-product"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            + Add New Product
          </Link>

          <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">
            Logout
          </button>
        </div>
      </div>

      <Section1 limit={4} view="list" title={"Products"}  />
    </>
  );
};

export default HomePage;
