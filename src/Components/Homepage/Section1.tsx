import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../API/Product/Product";
import Card from "../../UI/Card";
import { Link } from "react-router-dom";
import List from "../../UI/List";

interface Section1Params {
  isParentProduct?: boolean;
  limit?: number;
  page?: number;
  view?: "card" | "list";
  title: string;
}

const Section1 = ({
  isParentProduct = true,
  limit = 4,
  page = 1,
  view = "card",
  title,
}: Section1Params) => {
  const { data, pagination, loading, error, callApi } = getAllProducts();
  const [currentPage, setCurrentPage] = useState(page);
  const [totalPages, setTotalPages] = useState(1);

  // 🌀 Fetch products on mount and when page changes
  useEffect(() => {
    const fetchData = async () => {
      await callApi({ isParentProduct, limit, page: currentPage });
    };
    fetchData();
  }, [currentPage]);

  // 🧭 Update total pages whenever pagination data changes
  useEffect(() => {
    if (pagination?.totalPages) {
      setTotalPages(pagination.totalPages);
    }
  }, [pagination]);

  // 🔘 Pagination Handlers
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center py-8">
      <div className="text-3xl mb-6 font-semibold">{title}</div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div
        className={`flex ${
          view === "list" ? "flex-col" : "flex-wrap"
        } justify-center gap-6`}
      >
        {data?.map((item: any, index: number) => (
          <Link to={`/product/${item.id}`} key={item.id || index}>
            {view === "card" ? (
              <Card
                imgsrc={item.product_image}
                name={item.name}
                price={item.price}
              />
            ) : (
              <List
                imgsrc={item.product_image}
                name={item.name}
                price={item.price}
                role="admin"
              />
            )}
          </Link>
        ))}
      </div>

      {/* ✅ Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center gap-4 mt-8">
          <button
            className={`px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={currentPage === 1}
            onClick={handlePrev}
          >
            Prev
          </button>

          <span className="text-lg font-semibold">
            Page {currentPage} of {totalPages}
          </span>

          <button
            className={`px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={currentPage === totalPages}
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Section1;
