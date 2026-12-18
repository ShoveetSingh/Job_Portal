import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

function Logout() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
   const apiUrl = import.meta.env.VITE_API_URL;
  const handleLogout = async () => {
    setLoading(true);

    try {
      const response = await fetch(`${apiUrl}/logout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Logout failed!");
      }

      setMessage("Logged out successfully!");

      navigate("/");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5] px-5 py-12">
      <div className="bg-white border border-slate-200/80 shadow-2xl shadow-slate-300/40 rounded-2xl p-8 md:p-10 text-center w-full max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-rose-50 border border-rose-100">
          <LogOut size={22} strokeWidth={1.8} className="text-[#A67C52]" />
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Logout
        </h1>

        <p className="text-slate-500 mb-7 leading-relaxed">
          Are you sure you want to logout?
        </p>

        <button
          onClick={handleLogout}
          disabled={loading}
          className="bg-rose-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-rose-700 shadow-lg shadow-rose-600/20 transition duration-300 disabled:opacity-50"
        >
          {loading ? "Logging out..." : "Logout"}
        </button>

        {message && (
          <p className="mt-5 text-sm font-medium text-[#A67C52]">{message}</p>
        )}

        <p className="text-slate-400 text-xs mt-8">
          CareerConnect · Your future starts here
        </p>
      </div>
    </div>
  );
}

export default Logout;
