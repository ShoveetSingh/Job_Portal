import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Update from "./Update";
import { Link } from "react-router-dom";

function Login() {
   const nav=useNavigate();
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const apiUrl = import.meta.env.VITE_API_URL;

    try {
      const response = await fetch(`${apiUrl}/candidate/login`, {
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
      nav('/UpdateProfile')
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center py-2">
      <form
        onSubmit={handleLogin}
        className="bg-gradient-to-br from-[#ffffff] via-[#fff7ed] to-[#ffedd5] border border-orange-900/10 p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md"
      >
        <div className="text-center mb-6">
          {/* <div className="w-10 h-10 bg-blue-600/20 border border-blue-400/30 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <span className="text-3xl">👤</span>
          </div> */}

          <h1 className="text-3xl font-bold text-gray-400 mb-2">
            Welcome Back
          </h1>

          <p className="text-gray-400 text-sm">
            Login to continue your career journey
          </p>
        </div>

        <label className="block mb-2 text-gray-500 font-medium text-sm">
          Email Address
        </label>

        <input
          type="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full  border border-slate-600 text-white placeholder-gray-500 p-2 rounded-xl mb-5 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
        />

        <label className="block mb-2 text-gray-500 font-medium text-sm">
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
          className="w-full  border border-slate-600 text-gray-500 placeholder-gray-500 p-2 rounded-xl mb-6 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#D8C3A5] text-white font-semibold p-3.5 rounded-xl hover:bg-[#A67C52] active:scale-[0.98] transition duration-300 shadow-lg shadow-blue-600/20 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p className="mt-5 text-center text-sm text-blue-300">{message}</p>
        )}

        <p className="text-center text-gray-500 text-xs mt-8">
          jobsamadhan · Your future starts here
        </p>

        <div className="text-center mt-5">
          <Link
            to="/reset"
            className="text-sm font-semibold text-[#A67C52] hover:text-[#8F6843] underline underline-offset-4 transition-colors duration-200"
          >
            Forgot password?
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
