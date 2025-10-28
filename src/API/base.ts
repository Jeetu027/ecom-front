import { useState } from "react";

interface BaseApiOptions {
  method?: string;
  headers?: HeadersInit;
  body?: any;
}

const API_URL = "http://localhost:3000"; // Replace with your backend URL

// Utility to get a specific cookie value
const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
};

export const useBaseApi = <T>(tempToken?: string | null) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const baseApi = async (
    endpoint: string,
    options: BaseApiOptions = {}
  ): Promise<T | null> => {
    setLoading(true);
    setError(null);

    const token = getCookie("token") || tempToken;

    console.log(token);

    const isFormData = options.body instanceof FormData;

    const config: RequestInit = {
      method: options.method || "GET",
      headers: {
        ...(!isFormData && { "Content-Type": "application/json" }), // only for JSON
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      body: isFormData // automatically select multipart data if its form data.
        ? options.body
        : options.body
        ? JSON.stringify(options.body)
        : undefined,
      credentials: "include",
    };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, config);

      // Handle Unauthorized (401)
      if (response.status === 401) {
        throw new Error("Unauthorized - Token missing or expired");
      }

      // Parse JSON once
      const result = await response.json();

      // Handle Non-OK responses
      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setData(result);
      return result as T;
    } catch (err: any) {
      console.error("API Error:", err);
      setError(err.message || "Something went wrong");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, baseApi };
};
