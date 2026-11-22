import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Update_password() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${apiUrl}/update-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Password update failed!");
      }

      setMessage(data.message || "Password updated successfully!");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600/20 border border-blue-400/30 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <span className="text-3xl">🔐</span>
          </div>

          <h2 className="text-3xl font-bold text-white mb-3">
            Update Password
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed">
            Create a new password to secure your CareerConnect account.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-sm font-medium text-gray-200">
            New Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your new password"
            required
            minLength={8}
            className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-gray-500 rounded-xl p-3.5 mb-6 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition"
          />

          <button
            type="submit"
            disabled={loading || !token}
            className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-600/20 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>

        {message && (
          <p className="text-center mt-5 text-sm text-blue-300">{message}</p>
        )}

        {!token && (
          <p className="text-center mt-5 text-red-400 text-sm">
            Invalid or missing reset token.
          </p>
        )}

        <p className="text-center text-gray-500 text-xs mt-8">
          CareerConnect · Your future starts here
        </p>
      </div>
    </div>
  );
}

export default Update_password;
