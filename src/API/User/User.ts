import { useBaseApi } from "../base";
import type { UserType } from "./user.types";

export const getCurrentUser = () => {
  const { data, baseApi, loading, error } = useBaseApi<UserType>();

  const callApi = async () => {
    await baseApi(`/user/getuser`, {
      method: "GET",
    });
  };

  return { data, loading, error, callApi };
};
