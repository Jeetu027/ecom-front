import { useBaseApi } from "../base";

//register

export const login = () => {
  const { data, baseApi, loading, error } = useBaseApi<{
    token: string;
  }>();
  const callApi = async (email: string, password: string) => {
    await baseApi("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    const token = data?.token;
    document.cookie = `token=${token}; path=/; max-age=${
      24 * 60 * 60
    }; SameSite=Lax`;
  };

  return { data, loading, error, callApi };
};

export const resetPassword = () => {
  const { data, baseApi, loading, error } = useBaseApi<{
    message: string;
  }>();
  const callApi = async (email: string) => {
    await baseApi("/auth/reset-password", {
      method: "POST",
      body: { email },
    });
  };

  return { data, loading, error, callApi };
};

export const updatePassword = (tempToken?: string | null) => {
  const { data, baseApi, loading, error } = useBaseApi<{
    message: string;
  }>(tempToken);
  const callApi = async (newPassword: string) => {
    await baseApi("/auth/update-password", {
      method: "POST",
      body: { newPassword },
    });
  };

  return { data, loading, error, callApi };
};
