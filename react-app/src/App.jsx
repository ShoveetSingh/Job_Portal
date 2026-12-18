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
      {/* Navbar */}
      <nav className="w-full flex justify-end items-center gap-7 px-8 py-5 flex-wrap">
        <Link
          to="/"
          className="text-base font-semibold text-slate-700 hover:text-[#A67C52] transition-colors"
        >
          Home
        </Link>

        <Link
          to="/Jobs"
          className="text-base font-semibold text-slate-700 hover:text-[#A67C52] transition-colors"
        >
          Jobs
        </Link>

        <Link
          to="/UpdateProfile"
          className="text-base font-semibold text-slate-700 hover:text-[#A67C52] transition-colors"
        >
          Update-Profile
        </Link>

        <Link
          to
          className="text-base font-semibold text-slate-700 hover:text-[#A67C52] transition-colors"
        >
          My Applications
        </Link>

        <Link
          to={role === "admin" ? "/AdminPanel" : "/AdminLogin"}
          className="text-base font-semibold text-[#A67C52] hover:text-blue-900 transition-colors"
        >
          {role === "admin" ? "Admin Panel" : "Are you an Admin?"}
        </Link>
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
