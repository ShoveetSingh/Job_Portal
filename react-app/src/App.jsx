import Register from "./pages/Register";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./components/Footer";
import { Briefcase, Target, User, Clipboard, Menu, X } from "lucide-react";

function App() {
  const [activeForm, setActiveForm] = useState("");
  const [role, setRole] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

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

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/jobs", label: "Jobs" },
    { to: "/UpdateProfile", label: "Update-Profile" },
    { to: "/applications", label: "My Applications" },
    { to: "/AdminLogin", label: "Are you an Admin?", admin: true },
  ];

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-blue-100 flex flex-col">
      {/* Responsive Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm">
        <div className="w-full px-4 sm:px-8 py-3 flex items-center justify-between">
          {/* Logo + Brand Name */}
          <div className="flex items-center gap-2 sm:gap-3">
            <img
              src="/web.png"
              alt="JobSamadhan Logo"
              className="h-11 w-11 sm:h-14 sm:w-14 object-contain"
            />

            <h1 className="text-xl sm:text-2xl font-bold text-[#172033]">
              Job<span className="text-[#A67C52]">Samadhan</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={
                  link.admin
                    ? "text-md font-semibold text-[#A67C52] hover:text-[#8F6843]"
                    : "text-md font-semibold text-slate-700 hover:text-[#A67C52]"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-slate-700 hover:text-[#A67C52]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={
                  link.admin
                    ? "text-md font-semibold text-[#A67C52] hover:text-[#8F6843]"
                    : "text-md font-semibold text-slate-700 hover:text-[#A67C52]"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col items-center px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-10 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-5">
            Find the Right Job.{" "}
            <span className="text-[#A67C52]">Build Future.</span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
            Discover employment opportunities across industries, connect your
            skills with the right positions, and take the next step towards a
            successful career with JobSamadhan.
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

        {/* Why Choose JobSamadhan */}
        <section className="w-full max-w-6xl mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose <span className="text-[#A67C52]">JobSamadhan?</span>
            </h2>

            <p className="text-slate-600 text-lg">
              Everything you need to take the next step in your career.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Briefcase />,
                title: "Explore Opportunities",
                description:
                  "Discover job openings across different industries and professional fields.",
              },
              {
                icon: <Target />,
                title: "Find Suitable Jobs",
                description:
                  "Explore positions that align with your qualifications, skills and interests.",
              },
              {
                icon: <User />,
                title: "Manage Your Profile",
                description:
                  "Maintain your professional information and keep your profile up to date.",
              },
              {
                icon: <Clipboard />,
                title: "Apply with Ease",
                description:
                  "Review job details and submit applications through a convenient platform.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="text-3xl mb-5">{item.icon}</div>

                <h3 className="text-lg font-bold text-slate-800 mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-600 text-sm leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="w-full max-w-6xl mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How It <span className="text-[#A67C52]">Works</span>
            </h2>

            <p className="text-slate-600 text-lg">
              Start your job search in four simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: "01",
                title: "Create Your Account",
                description: "Register and set up your professional profile.",
              },
              {
                number: "02",
                title: "Explore Jobs",
                description:
                  "Browse available vacancies and discover suitable opportunities.",
              },
              {
                number: "03",
                title: "Apply for Jobs",
                description:
                  "Choose the right position and submit your application.",
              },
              {
                number: "04",
                title: "Move Forward",
                description:
                  "Take the next step towards achieving your career goals.",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#D8C3A5] text-white flex items-center justify-center text-xl font-bold">
                  {step.number}
                </div>

                <h3 className="font-bold text-slate-800 text-lg mb-3">
                  {step.title}
                </h3>

                <p className="text-slate-600 text-sm leading-7">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="w-full max-w-5xl mt-24 mb-10 bg-[#172033] rounded-3xl px-8 py-14 text-center shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Your Next Opportunity Starts Here.
          </h2>

          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            Whether you are a fresher starting your career or an experienced
            professional seeking new opportunities, take the first step with
            JobSamadhan.
          </p>

          <button
            onClick={() => setActiveForm("register")}
            className="bg-[#D8C3A5] hover:bg-[#A67C52] text-white font-semibold px-10 py-3.5 rounded-xl transition-all duration-300"
          >
            Get Started
          </button>
        </section>

        <p className="text-slate-500 text-sm mt-6 text-center">
          Your next opportunity starts here.
        </p>
      </main>

      {/* Full Width Footer */}
      <Footer />
    </div>
  );
}

export default App;
