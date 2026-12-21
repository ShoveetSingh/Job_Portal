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
        const response = await fetch(`${apiUrl}/check-session`, {
          method: "GET",
          credentials: "include",
        });

        const session = await response.json();

        if (session.logged_in) {
          setIsLoggedIn(true);
          setEmail(session.email);
          setUsername(session.username || "");

          const res = await fetch(`${apiUrl}/file`, {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          });

          const data = await res.json();

          if (data.message) {
            setPhoto(`${apiUrl}/${data.message}`);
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
    <div className="font-['Plus_Jakarta_Sans']   top-5 right-6 z-50 flex items-center gap-3 py-2 px-8">
      {isLoggedIn ? (
        <>
          {/* Profile Image */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#A67C52] hover:border-blue-700 shadow-md transition"
          >
            <img
              src={photo || "/Minimalist Blue Profile Avatar.png"}
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          </button>

          {/* Username */}
          <span className="text-slate-800 text-sm font-semibold">
            {username}
          </span>

          {/* Dropdown */}
          {isOpen && (
            <div className="absolute right-0 top-14 w-56 bg-white border border-slate-200 rounded-xl shadow-xl p-2">
              <div className="px-3 py-2 text-xs text-slate-500 truncate border-b border-slate-100">
                {email}
              </div>

              <a
                href="/Logout"
                className="block px-3 py-2 mt-1 rounded-lg text-red-600 hover:bg-red-50 transition text-sm font-medium"
              >
                Logout
              </a>
            </div>
          )}
        </>
      ) : (
        <a
          href="/Login"
          className="text-[#A67C52] hover:text-blue-900 font-semibold transition text-medium"
        >
          Login
        </a>
      )}
    </div>
  );
}

export default Profile;
