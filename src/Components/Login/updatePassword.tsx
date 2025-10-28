import React, { useState } from "react";
import { updatePassword } from "../../API/Auth/Auth";
import { useSearchParams } from "react-router-dom";

const UpdatePassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { data, loading, error, callApi } = updatePassword(token);
  const handleUpdatePassword = async () => {
    await callApi(newPassword);
  };

  return (
    <div>
      <input
        type="password"
        placeholder="New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <button onClick={handleUpdatePassword} disabled={loading}>
        {loading ? "Updating..." : "Update Password"}
      </button>
      {error && <div className="error">{error}</div>}
      {data && <div className="success">{data.message}</div>}
    </div>
  );
};

export default UpdatePassword;
