import Register from "./pages/Register";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function App() {
  const [activeForm, setActiveForm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const url=import.meta.env.VITE_API_URL;
  const [role, setRole] = useState("");
  useEffect(()=>{
   async function admin(){
          const response = await fetch(`${url}/check-session`, {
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
      const response = await fetch(`${url}/check-session`, {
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
  <div className="font-['Plus_Jakarta_Sans']  min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 flex flex-col items-center justify-center px-6 py-8">
    {/* Admin Link */}
    <div className="fixed top-5 right-6 z-50">
      <Link
        className="inline-flex items-center text-lg font-semibold text-[#A67C52] underline underline-offset-4 decoration-blue-300 transition-all duration-300 hover:text-blue-900 hover:decoration-blue-700"
        to={role === "admin" ? "/AdminPanel" : "/AdminLogin"}
      >
        {role === "admin" ? "Admin Panel" : "Are you an Admin?"}
      </Link>
    </div>

    {/* Heading */}
    <div className="text-center mb-10">
      <h1 className="font-['Plus_Jakarta_Sans'] text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-5">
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
        className="bg-[#D8C3A5] text-gray-200 font-semibold px-12 py-2.5 rounded-xl border border-[#D8C3A5]/50 shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A67C52] "
      >
        Register
      </button>

      <button
        onClick={async () => {
          const loggedIn = await checkSession();
          setActiveForm(loggedIn ? "logout" : "login");
        }}
        className="bg-[#A67C52] border border-blue-200  text-[#F8FAFC] font-semibold px-12 py-3.5 rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1"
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

    {/* Footer */}
    <p className="text-slate-500 text-sm mt-16">
      Your next opportunity starts here.
    </p>
  </div>
);

}

export default App;
