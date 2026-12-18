import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { ShieldCheck } from "lucide-react";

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
  <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full flex flex-col bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5]">
    {/* Main Login Section */}
    <main className="flex-1 w-full flex items-center justify-center p-6">
      <form
        onSubmit={handleLogin}
        className="bg-[#f1f5ef] border border-[#c5d2bf]/70 p-8 md:p-10 rounded-2xl shadow-2xl shadow-[#879b7d]/20 w-full max-w-md"
      >
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-[#F5EBDD] border border-[#D8C3A5]/40">
          <ShieldCheck size={22} strokeWidth={1.8} className="text-[#A67C52]" />
        </div>

        <h1 className="text-2xl font-extrabold mb-2 text-center text-slate-900 tracking-tight">
          Admin Login
        </h1>

        <p className="text-slate-500 text-sm text-center mb-8">
          Sign in to access the administration panel
        </p>

        <label className="block mb-2 text-sm font-semibold text-slate-700">
          Admin Email
        </label>

        <input
          type="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 placeholder-slate-400 p-3 rounded-xl mb-5 outline-none focus:border-[#A67C52] focus:ring-4 focus:ring-[#D8C3A5]/20 transition"
        />

        <label className="block mb-2 text-sm font-semibold text-slate-700">
          Admin Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
          className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 placeholder-slate-400 p-3 rounded-xl mb-6 outline-none focus:border-[#A67C52] focus:ring-4 focus:ring-[#D8C3A5]/20 transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#A67C52] text-white p-3 rounded-xl font-bold hover:bg-[#8F6843] disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg shadow-[#A67C52]/20"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p className="mt-5 text-center text-sm text-[#A67C52]">{message}</p>
        )}

        <p className="mt-8 text-center text-xs text-slate-400 font-medium tracking-wide">
          Secure Administration Access
        </p>
      </form>
    </main>

    {/* Full Width Footer */}
    <Footer />
  </div>
);

}

export default AdminLogin;
