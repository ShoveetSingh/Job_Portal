import { useState } from "react";
import Footer from "../components/Footer";
import Profile from "../components/Profile";
import { Link } from "react-router-dom";
import { KeyRound, Menu, X } from "lucide-react";

function Password_reset() {
  const [Email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/jobs", label: "Jobs" },
    { to: "/UpdateProfile", label: "Update-Profile" },
    { to: "/applications", label: "My Applications" },
  ];

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5] flex flex-col">
      {/* Responsive Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3">
          {/* Logo + Navigation + Profile + Mobile Menu */}
          <div className="flex items-center justify-between lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0">
              <img
                src="/web.png"
                alt="JobSamadhan Logo"
                className="h-11 w-11 sm:h-14 sm:w-14 object-contain shrink-0"
              />

              <h1 className="text-xl sm:text-2xl font-semibold text-[#172033] whitespace-nowrap">
                Job<span className="text-[#A67C52]">Samadhan</span>
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-9">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="lg:text-medium lg:px-4  xl:text-base font-semibold text-slate-700 hover:text-[#A67C52] whitespace-nowrap transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Profile + Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0 justify-self-end">
              <Profile />

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-[#A67C52] hover:bg-slate-100 transition-colors"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="lg:hidden border-t border-slate-200 mt-3 pt-4 pb-2 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm sm:text-base font-medium text-slate-700 hover:text-[#A67C52] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full flex items-center justify-center px-3 sm:px-5 py-8 sm:py-12">
        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-300/40 p-5 sm:p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-7 sm:mb-8">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#F5EBDD] border border-[#D8C3A5]/40 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5">
              <KeyRound
                size={22}
                strokeWidth={1.8}
                className="text-[#A67C52]"
              />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Reset Password
            </h2>

            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Enter your registered email address and we'll send you a password
              reset link.
            </p>
          </div>

          {/* Reset Form */}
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
              className="w-full min-w-0 bg-[#F8FAFC] border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl px-3 sm:px-4 py-3 sm:py-3.5 mb-5 sm:mb-6 outline-none focus:ring-4 focus:ring-[#D8C3A5]/20 focus:border-[#A67C52] transition text-sm sm:text-base"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#A67C52] text-white font-bold py-3 sm:py-3.5 rounded-xl hover:bg-[#8F6843] shadow-lg shadow-[#A67C52]/20 transition duration-300 disabled:opacity-50 text-sm sm:text-base"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          {/* Response Message */}
          {message && (
            <p className="text-center mt-5 text-sm text-[#A67C52] font-medium break-words">
              {message}
            </p>
          )}

          <p className="text-center text-slate-400 text-xs mt-7 sm:mt-8">
            jobsamadhan · Your future starts here
          </p>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Password_reset;
