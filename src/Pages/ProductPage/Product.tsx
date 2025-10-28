import { useEffect } from "react";
import { getProductById } from "../../API/Product/Product";
import { useParams } from "react-router-dom";

const Products = () => {
  const { id } = useParams();
  const { data, loading, error, callApi } = getProductById();
  useEffect(() => {
    if (id) callApi(id);
  }, [id]);

  return (
    <div className="flex justify-center items-center gap-10">
      <img
        className="w-130 h-130 bg-[#F0EEED]"
        src={data?.product_image}
        alt="Product Image"
      />

      <div className="flex flex-col">
        <div className="text-3xl">{data?.name}</div>
        <div className="text-2xl">${data?.price}</div>
        <div className="w-100">{data?.description}</div>
        <div className="text-xl">{data?.color}</div>
        <div className="text-xl"> {data?.size}</div>
        <div className="bg-black text-white w-fit p-2 rounded-4xl ">
          Add to cart
        </div>
      </div>
    </div>
  );
};

export default Products;
