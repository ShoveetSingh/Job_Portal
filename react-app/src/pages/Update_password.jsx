import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import { KeyRound } from "lucide-react";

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
    <div className="flex flex-col">
      <div className="font-['Plus_Jakarta_Sans'] min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5] flex   items-center justify-center px-5 py-12">
        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-300/40 p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#F5EBDD] border border-[#D8C3A5]/40 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <KeyRound
                size={22}
                strokeWidth={1.8}
                className="text-[#A67C52]"
              />
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Update Password
            </h2>

            <p className="text-slate-500 text-sm leading-relaxed">
              Create a new password to secure your JobSamadhan account.
            </p>

            <p className="text-red-500 py-2 font-semibold text-sm leading-relaxed">
              Link valid till 15 minutes.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              New Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your new password"
              required
              minLength={8}
              className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl p-3.5 mb-6 outline-none focus:ring-4 focus:ring-[#D8C3A5]/20 focus:border-[#A67C52] transition"
            />

            <button
              type="submit"
              disabled={loading || !token}
              className="w-full bg-[#A67C52] text-white font-bold py-3.5 rounded-xl hover:bg-[#8F6843] shadow-lg shadow-[#A67C52]/20 transition duration-300 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>

          {message && (
            <p className="text-center mt-5 text-sm text-[#A67C52] font-medium">
              {message}
            </p>
          )}

          {!token && (
            <p className="text-center mt-5 text-red-500 text-sm font-medium">
              Invalid or missing reset token.
            </p>
          )}

          <p className="text-center text-slate-400 text-xs mt-8">
            JobSamadhan · Your future starts here
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Update_password;
