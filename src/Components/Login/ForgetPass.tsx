import { useEffect, useState } from "react";
import { resetPassword } from "../../API/Auth/Auth";
import { getCurrentUser } from "../../API/User/User";
import { useNavigate } from "react-router-dom";

const ForgetPass = () => {
  const [email, setEmail] = useState("");
  const { data, loading, error, callApi } = resetPassword();
  const { data: newData, callApi: userApi } = getCurrentUser();
  const navigator = useNavigate();
  const handleClick = async () => {
    await callApi(email);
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
      <div className="font-bold text-4xl">Forget Password</div>
      <div className="text-gray-400">
        Please enter your email address to reset your password
      </div>
      <input
        className="w-103 h-12 border-1 border-gray-400 p-4 mt-12"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <div
        onClick={handleClick}
        className="w-103 h-12 border-1 border-gray-400 bg-red-500 text-white flex justify-center items-center cursor-pointer"
      >
        {loading ? "Sending Mail..." : data ? "Mail Sent" : "Reset Password"}
      </div>
      {error && <div className="text-red-500">{error}</div>}
    </div>
  );
};

export default ForgetPass;
