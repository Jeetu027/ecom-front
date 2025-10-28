import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser } from "../../API/User/User";

const Register = () => {
  const { data: newData, callApi: userApi } = getCurrentUser();
  const navigator = useNavigate();
  useEffect(() => {
    userApi();
  }, []);

  useEffect(() => {
    if (newData) {
      navigator("/homepage");
    }
  }, [newData]);

  return (
    <div className="flex justify-center items-center  flex-col gap-3 border-1 border-gray-400 p-6 h-130">
      <div className="font-bold text-4xl">Register</div>
      <div className="text-gray-400">
        Please register using account detail below
      </div>
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4 mt-12"
        placeholder="Full Name"
      />
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4"
        placeholder="Email"
      />
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4"
        placeholder="Password"
        type="password"
      />
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4"
        placeholder="Confirm Password"
        type="password"
      />

      <div className="w-103 h-12 border-1 border-gray-400 bg-red-500 text-white flex justify-center items-center cursor-pointer mt-4">
        Register
      </div>
      <div>
        Already have an account?{" "}
        <Link to="/login" className="ml-1 text-blue-500 cursor-pointer">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Register;
