import { useState } from "react";

function Password_reset() {
  const [Email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const apiUrl = import.meta.env.VITE_API_URL;

    try {
      const response = await fetch(`${apiUrl}/password_recovery`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Email: Email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Request failed!");
      }

      setMessage(data.message || "Password reset link sent to your email!");
      setEmail("");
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

          <h2 className="text-3xl font-bold text-white mb-3">Reset Password</h2>

          <p className="text-gray-400 text-sm leading-relaxed">
            Enter your registered email address and we'll send you a password
            reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-sm font-medium text-gray-200">
            Email Address
          </label>

          <input
            type="email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your registered email"
            required
            className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-gray-500 rounded-xl p-3.5 mb-6 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-600/20 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <p className="text-center mt-5 text-sm text-blue-300">{message}</p>
        )}

        <p className="text-center text-gray-500 text-xs mt-8">
          CareerConnect · Your future starts here
        </p>
      </div>
    </div>
  );
}

export default Password_reset;
