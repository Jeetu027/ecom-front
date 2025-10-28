import { useBaseApi } from "../base";
import type { ProductType } from "./Product.types";

export const getAllProducts = () => {
  const { data, baseApi, loading, error } = useBaseApi<{
    data: ProductType[];
    pagination: {
      total: number;
      totalPages: number;
      currentPage: number;
      limit: number;
    };
  }>();

  const callApi = async (query?: {
    isParentProduct?: boolean;
    limit?: number;
    page?: number;
  }) => {
    let queryString = "";

    if (query) {
      const params = [];
      for (const key in query) {
        const value = query[key as keyof typeof query];
        if (value !== undefined && value !== null) {
          params.push(`${key}=${encodeURIComponent(String(value))}`);
        }
      }

      if (params.length > 0) {
        queryString = `?${params.join("&")}`;
      }
    }
    await baseApi(`/product/get-product${queryString}`, {
      method: "GET",
    });
  };

  return {
    data: data?.data,
    pagination: data?.pagination,
    loading,
    error,
    callApi,
  };
};

export const getProductById = () => {
  const { data, baseApi, loading, error } = useBaseApi<ProductType>();

  const callApi = async (id: string) => {
    await baseApi(`/product/${id}`, {
      method: "GET",
    });
  };

  return { data, loading, error, callApi };
};

export const addProduct = () => {
  const { data, baseApi, loading, error } = useBaseApi<ProductType>();

  const callApi = async (params: FormData) => {
    await baseApi("/product/create-product", {
      method: "POST",
      body: params,
    });
  };

  return { data, loading, error, callApi };
};
