import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [message, setMessage] = useState("Verifying your email...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function verifyEmail() {
      if (!token) {
        setMessage("Invalid or missing verification token.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:8000/verify-email", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: token,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Email verification failed!");
        }

        setMessage(data.message || "Email verified successfully!");
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    verifyEmail();
  }, [token]);

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5] p-6">
      <div className="bg-white border border-slate-200/80 p-8 md:p-10 rounded-2xl shadow-2xl shadow-slate-300/40 text-center max-w-md w-full">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-[#F5EBDD] border border-[#D8C3A5]/40">
          {loading ? (
            <span className="text-3xl">⏳</span>
          ) : (
            <span className="text-3xl">✉️</span>
          )}
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Email Verification
        </h2>

        <p className="text-slate-600 leading-relaxed">{message}</p>

        {loading && (
          <div className="mt-6 flex items-center justify-center gap-3 text-[#A67C52]">
            <div className="w-5 h-5 border-2 border-[#D8C3A5]/30 border-t-[#A67C52] rounded-full animate-spin"></div>
            <span className="text-sm font-semibold">Please wait...</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerifyEmail;
