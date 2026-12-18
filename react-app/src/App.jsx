import Register from "./pages/Register";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./components/Footer";

function App() {
  const [activeForm, setActiveForm] = useState("");
  const [role, setRole] = useState("");
  const url = import.meta.env.VITE_API_URL;

  useEffect(() => {
    async function admin() {
      try {
        const response = await fetch(`${url}/check-session`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();
        setRole(data.role || "");
      } catch (error) {
        console.error("Session check failed:", error);
      }
    }

    admin();
  }, [url]);

  async function checkSession() {
    try {
      const response = await fetch(`${url}/check-session`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();
      return data.logged_in === true;
    } catch (error) {
      console.error("Session check failed:", error);
      return false;
    }
  }

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-blue-100 flex flex-col">
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm">
        <div className="w-full px-8 py-3 flex items-center justify-between">
          {/* Logo + Brand Name */}
          <div className="flex items-center gap-3">
            <img
              src="/web.png"
              alt="JobSamadhan Logo"
              className="h-14 w-14 object-contain"
            />

            <h1 className="text-2xl font-bold text-[#172033]">
              Job<span className="text-[#A67C52]">Samadhan</span>
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-10">
            <Link
              to="/"
              className="text-md font-semibold text-slate-700 hover:text-[#A67C52]"
            >
              Home
            </Link>

            <Link
              to="/jobs"
              className="text-md font-semibold text-slate-700 hover:text-[#A67C52]"
            >
              Jobs
            </Link>

            <Link
              to="/UpdateProfile"
              className="text-md font-semibold text-slate-700 hover:text-[#A67C52]"
            >
              Update-Profile
            </Link>

            <Link
              to="/applications"
              className="text-md font-semibold text-slate-700 hover:text-[#A67C52]"
            >
              My Applications
            </Link>

            <Link
              to="/AdminLogin"
              className="text-md font-semibold text-[#A67C52] hover:text-[#8F6843]"
            >
              Are you an Admin?
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col items-center justify-center px-6 py-12">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="font-['Plus_Jakarta_Sans'] text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-5">
            Welcome to <span className="text-[#D8C3A5]">jobsamadhan</span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl">
            Discover opportunities. Build your future.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 mb-6">
          <button
            onClick={() => setActiveForm("register")}
            className="bg-[#D8C3A5] text-white font-semibold px-12 py-3.5 rounded-xl border border-[#D8C3A5]/50 shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A67C52]"
          >
            Register
          </button>

          <button
            onClick={async () => {
              const loggedIn = await checkSession();
              setActiveForm(loggedIn ? "logout" : "login");
            }}
            className="bg-[#A67C52] border border-blue-200 text-white font-semibold px-12 py-3.5 rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1"
          >
            Login
          </button>
        </div>

        {/* Forms */}
        <div className="w-full max-w-md">
          {activeForm === "register" && <Register />}
          {activeForm === "login" && <Login />}
          {activeForm === "logout" && <Logout />}
        </div>

        {/* Tagline */}
        <p className="text-slate-500 text-sm mt-12 text-center">
          Your next opportunity starts here.
        </p>
      </main>

      {/* Full Width Footer */}
      <Footer />
    </div>
  );
}

export default App;
