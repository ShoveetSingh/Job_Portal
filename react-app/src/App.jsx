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
  <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 flex flex-col items-center justify-center px-6 py-12">
    {/* Admin Link */}
    <div className="fixed top-5 right-6 z-50">
      <Link
        className="inline-flex items-center text-lg font-semibold text-blue-700 underline underline-offset-4 decoration-blue-300 transition-all duration-300 hover:text-blue-900 hover:decoration-blue-700"
        to={role === "admin" ? "/AdminPanel" : "/AdminLogin"}
      >
        {role === "admin" ? "Admin Panel" : "Are you an Admin?"}
      </Link>
    </div>

    {/* Heading */}
    <div className="text-center mb-12">
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-5">
        Welcome to <span className="text-blue-600">jobsamadhan</span>
      </h1>

      <p className="text-slate-600 text-lg md:text-xl">
        Discover opportunities. Build your future.
      </p>
    </div>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row gap-5 mb-10">
      <button
        onClick={() => setActiveForm("register")}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-12 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1"
      >
        Register
      </button>

      <button
        onClick={async () => {
          const loggedIn = await checkSession();
          setActiveForm(loggedIn ? "logout" : "login");
        }}
        className="bg-white border border-blue-200 hover:bg-blue-50 text-blue-700 font-semibold px-12 py-3.5 rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1"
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
