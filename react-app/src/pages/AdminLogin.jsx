import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AdminLogin() {
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const apiUrl = import.meta.env.VITE_API_URL;

    try {
      const response = await fetch(`${apiUrl}/admin/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Email: Email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Login failed!");
      }

      setMessage(data.message || "Login successful!");
      console.log(data);
      setEmail("");
      setPassword("");
      navigate("/AdminPanel");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-xl border border-white/15 p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md"
      >
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/30">
          <span className="text-3xl">🛡️</span>
        </div>

        <h1 className="text-2xl font-bold mb-2 text-center text-white">
          Admin Login
        </h1>

        <p className="text-gray-400 text-sm text-center mb-8">
          Sign in to access the administration panel
        </p>

        <label className="block mb-2 text-sm font-medium text-gray-300">
          Admin Email
        </label>

        <input
          type="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-gray-500 p-3 rounded-xl mb-5 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
        />

        <label className="block mb-2 text-sm font-medium text-gray-300">
          Admin Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
          className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-gray-500 p-3 rounded-xl mb-6 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-blue-900/30"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p className="mt-5 text-center text-sm text-blue-300">{message}</p>
        )}

        <p className="mt-8 text-center text-xs text-gray-500">
          Secure Administration Access
        </p>
      </form>
    </div>
  );
}

export default AdminLogin;
