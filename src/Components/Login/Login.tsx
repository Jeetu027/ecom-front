import React, { useEffect, useState } from "react";
import { Link, useNavigate, useRoutes } from "react-router-dom";
import { login } from "../../API/Auth/Auth";
import { getCurrentUser } from "../../API/User/User";

const Login = () => {
  const { data, loading, error, callApi } = login();
  const { data: newData, callApi: userApi } = getCurrentUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigator = useNavigate();

  const handleLogin = async () => {
    // Implement login logic here
    // const route = useRoutes();
    await callApi(email, password);
    if (data) {
      navigator("/homepage");
    }
  };

  useEffect(() => {
    userApi();
  }, []);

  useEffect(() => {
    if (newData) {
      navigator("/homepage");
    }
  }, [newData]);

  return (
    <div className="flex justify-center items-center  flex-col gap-3 border-1 border-gray-400 p-6 h-125">
      <div className="font-bold text-4xl">Login</div>
      <div className="text-gray-400">
        Please login using account detail bellow
      </div>
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4 mt-12"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4"
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <Link
        to="/forget"
        className="text-blue-500 cursor-pointer w-full text-sm mt-6"
      >
        Forget Your Password?
      </Link>
      <div
        onClick={handleLogin}
        className="w-103 h-12 border-1 border-gray-400 bg-red-500 text-white flex justify-center items-center cursor-pointer"
      >
        {loading ? "Logging in..." : "Login"}
      </div>
      {error && <div className="text-red-500">{error}</div>}
      <div className=" text-sm mt-6">
        Don’t have an Account?
        <Link to="/register" className="ml-1 text-blue-500 cursor-pointer">
          Create account
        </Link>
      </div>
    </div>
  );
};

export default Login;
