import { useState } from "react";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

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
  <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5] flex flex-col">
    <nav className="w-full px-6 md:px-10 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#A67C52] transition-colors"
      >
        <span>←</span>
        Back to Home
      </Link>
    </nav>

    {/* Main Content */}
    <main className="flex-1 w-full flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-300/40 p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#F5EBDD] border border-[#D8C3A5]/40 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <span className="text-3xl">🔐</span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Reset Password
          </h2>

          <p className="text-slate-500 text-sm leading-relaxed">
            Enter your registered email address and we'll send you a password
            reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-sm font-semibold text-slate-700">
            Email Address
          </label>

          <input
            type="email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your registered email"
            required
            className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl p-3.5 mb-6 outline-none focus:ring-4 focus:ring-[#D8C3A5]/20 focus:border-[#A67C52] transition"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#A67C52] text-white font-bold py-3.5 rounded-xl hover:bg-[#8F6843] shadow-lg shadow-[#A67C52]/20 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <p className="text-center mt-5 text-sm text-[#A67C52] font-medium">
            {message}
          </p>
        )}

        <p className="text-center text-slate-400 text-xs mt-8">
          jobsamadhan · Your future starts here
        </p>
      </div>
    </main>

    {/* Full Width Footer */}
    <Footer />
  </div>
);

}

export default Password_reset;
