import { useState, useEffect } from "react";

function Profile() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    async function getProfile() {
      try {
        // Check candidate session
        const response = await fetch(`${apiUrl}/check-session`, {
          method: "GET",
          credentials: "include",
        });

        const session = await response.json();

        if (session.logged_in) {
          setIsLoggedIn(true);
           setEmail(session.email);
          // Fetch candidate details using the session
          const res = await fetch(`${apiUrl}/file`, {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          });

          const data = await res.json();
          if (data.message.length>0) {
            const abc = data.message;
            setPhoto(`${apiUrl}/${abc}`);
          }
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.error("Profile fetch failed:", error);
        setIsLoggedIn(false);
      }
    }
    getProfile();
  }, []);

  return (
    <div className="fixed top-5 right-6 z-50 flex items-center gap-3">
      {isLoggedIn ? (
        <>
          {/* Profile Image */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-11 h-11 rounded-full overflow-hidden border-2 border-blue-400 hover:border-blue-300 transition"
          >
            <img
              src={ photo || "/Minimalist Blue Profile Avatar.png"}
              
              className="w-11 h-11 rounded-full object-cover border-2 border-blue-400"
            />
          </button>

          {/* Username */}
          <span className="text-white text-sm font-semibold">{username}</span>

          {/* Logout Dropdown */}
          {isOpen && (
            <div className="absolute right-0 top-14 w-40 bg-slate-900 border border-white/15 rounded-xl shadow-xl z-50 p-2">
              <div className="px-3 py-2 text-xs text-gray-400 truncate">
                {email}
              </div>

              <a
                href="/Logout"
                className="block px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition text-sm"
              >
                Logout
              </a>
            </div>
          )}
        </>
      ) : (
        <a
          href="/Login"
          className="text-blue-400 hover:text-blue-300 font-semibold transition"
        >
          Login
        </a>
      )}
    </div>
  );
}

export default Profile;
