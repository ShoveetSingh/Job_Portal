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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6">
      <div className="bg-white/10 backdrop-blur-xl border border-white/15 p-8 md:p-10 rounded-2xl shadow-2xl text-center max-w-md w-full">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/30">
          {loading ? (
            <span className="text-3xl">⏳</span>
          ) : (
            <span className="text-3xl">✉️</span>
          )}
        </div>

        <h2 className="text-2xl font-bold text-white mb-4">
          Email Verification
        </h2>

        <p className="text-gray-300 leading-relaxed">{message}</p>

        {loading && (
          <div className="mt-6 flex items-center justify-center gap-3 text-blue-300">
            <div className="w-5 h-5 border-2 border-blue-300/30 border-t-blue-400 rounded-full animate-spin"></div>
            <span className="text-sm font-medium">Please wait...</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerifyEmail;
