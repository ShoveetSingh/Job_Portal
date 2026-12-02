import { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${apiUrl}/candidate/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Registration failed!");
      }

      setMessage(data.message || "Registration successful!");

      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center py-8">
      <form
        onSubmit={handleRegister}
        className="bg-gradient-to-br from-[#fff1f2] via-[#ffe4e6] to-[#fecdd3] border border-rose-900/10 p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-600/20 border border-blue-400/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✨</span>
          </div>

          <h1 className="text-3xl font-bold  mb-2">Create Account</h1>

          <p className="text-gray-400 text-sm">
            jobsamadhan and discover new opportunities
          </p>
        </div>

        <label className="block mb-2 text-gray-200 font-medium text-sm">
          Email Address
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-gray-500 p-3.5 rounded-xl mb-5 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
        />

        <label className="block mb-2 text-gray-200 font-medium text-sm">
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          required
          className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-gray-500 p-3.5 rounded-xl mb-6 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#D8C3A5] text-white font-semibold p-3.5 rounded-xl hover:bg-[#A67C52] active:scale-[0.98] transition duration-300 shadow-lg shadow-blue-600/20 disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {message && (
          <p className="mt-5 text-center text-sm text-blue-300">{message}</p>
        )}

        <p className="text-center text-gray-500 text-xs mt-8">
          jobsamadhan · Your future starts here
        </p>
      </form>
    </div>
  );
}

export default Register;
