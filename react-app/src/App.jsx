import Register from "./pages/Register";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function App() {
  const [activeForm, setActiveForm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  useEffect(()=>{
   async function admin(){
          const response = await fetch("http://localhost:8000/check-session", {
            method: "GET",
            credentials: "include",
          });

          const data = await response.json();
          console.log(data);
          setRole(data.role);
   }
   admin();
  },[])
  async function checkSession() {
    try {
      const response = await fetch("http://localhost:8000/check-session", {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();
      console.log(data);
      setIsLoggedIn(data.logged_in);
    } catch (error) {
      console.error("Session check failed:", error);
      setIsLoggedIn(false);
    }
  }

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex flex-col items-center justify-center px-6 py-12">
        <div className="fixed top-5 right-6 z-50">
          <Link
            className="inline-flex items-center text-lg font-semibold text-gray-300 underline underline-offset-4 decoration-gray-500 transition-all duration-300 hover:text-red-400 hover:decoration-red-400"
            to={role === "admin" ? "/AdminPanel" : "/AdminLogin"}
          >
            {role === "admin" ? "Admin Panel" : "Are you an Admin?"}
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5">
            Welcome to <span className="text-blue-400">CareerConnect</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl">
            Discover opportunities. Build your future.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 mb-10">
          <button
            onClick={() => setActiveForm("register")}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-12 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1"
          >
            Register
          </button>

          <button
            onClick={async () => {
              const loggedIn = await checkSession();
              setActiveForm(loggedIn ? "logout" : "login");
            }}
            className="bg-white/5 border border-blue-400/50 hover:bg-blue-600 text-blue-300 hover:text-white font-semibold px-12 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1"
          >
            Login
          </button>
        </div>

        <div className="w-full max-w-md">
          {activeForm === "register" && <Register />}

          {activeForm === "login" && <Login />}

          {activeForm === "logout" && <Logout />}
        </div>

        <p className="text-gray-500 text-sm mt-16">
          Your next opportunity starts here.
        </p>
      </div>
    </div>
  );
}

export default App;
