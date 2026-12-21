
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Profile from "../components/Profile";
import Footer from "../components/Footer";
import {
  UserRound,
  FileText,
  ClipboardList,
  Menu,
  X,
} from "lucide-react";

function Update() {
  const [form, setForm] = useState({
    UserName: "",
    Phone: 0,
    Father_Name: "",
    Address: "",
    Profession: "",
    Resume: null,
    Photo: null,
    Expected_Salary: "",
    Apply_for_Post: "",
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;
  const nav = useNavigate();

  useEffect(() => {
    async function getData() {
      const session = await fetch(`${apiUrl}/check-session`, {
        credentials: "include",
      });

      const check = await session.json();
      console.log(check);

      if (check.logged_in) {
        const res = await fetch(`${apiUrl}/data`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();

        setForm({
          UserName: data.message[0].UserName || "",
          Phone: data.message[0].Phone || 0,
          Father_Name: data.message[0].Father_Name || "",
          Address: data.message[0].Address || "",
          Profession: data.message[0].Profession || "",
          Resume: null,
          Photo: null,
          Expected_Salary: data.message[0].Expected_Salary || "",
          Apply_for_Post: data.message[0].Apply_for_Post || "",
        });
      } else {
        nav("/Login");
      }
    }

    getData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.files
        ? e.target.files[0]
        : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (value !== null) data.append(key, value);
    });

    const response = await fetch(`${apiUrl}/check-payment`, {
      method: "POST",
      credentials: "include",
    });

    const paid = await response.json();
    console.log(paid.message);

    if (paid.message == true) {
      const res = await fetch(`${apiUrl}/update-profile`, {
        method: "PUT",
        credentials: "include",
        body: data,
      });

      const result = await res.json();

      console.log(result);

      if (result.message) {
        window.location.reload();
      }
    } else {
      window.open("/payment", "_blank", "noopener,noreferrer");
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/jobs", label: "Jobs" },
    { to: "/UpdateProfile", label: "Update-Profile" },
    { to: "/applications", label: "My Applications" },
  ];

  const inputClass =
    "w-full min-w-0 bg-white border border-slate-300 text-slate-800 placeholder-slate-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition";

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Responsive Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3">
          {/* Logo + Desktop Navigation + Profile */}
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
                  className="text-sm xl:text-base font-medium text-slate-700 hover:text-[#A67C52] whitespace-nowrap transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Profile */}
            <div className="flex items-center ml-48  shrink-0 justify-self-end">
              <Profile />
            </div>

            {/* Mobile Menu Button - Separate Row */}
            <div className="lg:hidden flex justify-center   border-t border-slate-100">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="rounded-lg text-slate-700 hover:text-[#A67C52] hover:bg-slate-100 transition-colors"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="lg:hidden border-t border-slate-200 bg-white pt-4 pb-2 flex flex-col gap-4">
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

      {/* Main Page */}
      <div className="font-['Plus_Jakarta_Sans'] flex-1 min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 px-3 sm:px-4 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-blue-50 border-b border-blue-100 px-5 sm:px-8 py-6 sm:py-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-blue-100 border border-blue-200 rounded-2xl flex items-center justify-center">
                <UserRound
                  size={22}
                  strokeWidth={1.8}
                  className="text-[#A67C52]"
                />
              </div>

              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Update Profile
                </h1>

                <p className="text-[#A67C52] text-xs sm:text-sm mt-2">
                  Keep your candidate information up to date.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-[#F0F5F2] via-[#E5EEE9] to-[#D5E3DC] border border-[#A3BBAE]/40 p-4 sm:p-6 md:p-10 rounded-2xl shadow-2xl shadow-slate-300/30 w-full"
          >
            {/* Personal Information */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <ClipboardList
                  size={22}
                  strokeWidth={1.8}
                  className="text-[#A67C52] shrink-0"
                />
                Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Username
                  </label>

                  <input
                    type="text"
                    required
                    name="UserName"
                    value={form.UserName}
                    onChange={handleChange}
                    placeholder="Enter username"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    required
                    name="Phone"
                    value={form.Phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Father's Name
                  </label>

                  <input
                    type="text"
                    required
                    name="Father_Name"
                    value={form.Father_Name}
                    onChange={handleChange}
                    placeholder="Enter father's name"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Address
                  </label>

                  <textarea
                    required
                    name="Address"
                    value={form.Address}
                    onChange={handleChange}
                    placeholder="Enter your full address"
                    rows="3"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Profession
                  </label>

                  <input
                    type="text"
                    required
                    name="Profession"
                    value={form.Profession}
                    onChange={handleChange}
                    placeholder="Enter your profession"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Expected Salary
                  </label>

                  <input
                    type="text"
                    required
                    name="Expected_Salary"
                    value={form.Expected_Salary}
                    onChange={handleChange}
                    placeholder="e.g. 10LPA"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Applying for post
                  </label>

                  <input
                    type="text"
                    required
                    name="Apply_for_Post"
                    value={form.Apply_for_Post}
                    onChange={handleChange}
                    placeholder="Software Engineer"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-300 my-7 sm:my-8"></div>

            {/* Documents */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <FileText
                  size={22}
                  strokeWidth={1.8}
                  className="text-[#A67C52] shrink-0"
                />
                Documents & Profile Photo
              </h2>

              <div className="space-y-5">
                {/* Resume */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Resume (PDF)
                  </label>

                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 sm:p-5 hover:border-blue-400 transition bg-slate-50">
                    <input
                      type="file"
                      name="Resume"
                      accept=".pdf,application/pdf"
                      onChange={handleChange}
                      className="w-full min-w-0 text-sm text-slate-600 file:mr-2 sm:file:mr-4 file:py-2 file:px-3 sm:file:px-4 file:rounded-lg file:border-0 file:bg-[#A67C52] file:text-white file:font-semibold hover:file:bg-[#8F6843] file:cursor-pointer"
                    />

                    <p className="text-xs text-slate-500 mt-3">
                      Upload your resume in PDF format.
                    </p>
                  </div>
                </div>

                {/* Profile Photo */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Profile Photo
                  </label>

                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 sm:p-5 hover:border-blue-400 transition bg-slate-50">
                    <input
                      type="file"
                      name="Photo"
                      accept="image/*"
                      onChange={handleChange}
                      className="w-full min-w-0 text-sm text-slate-600 file:mr-2 sm:file:mr-4 file:py-2 file:px-3 sm:file:px-4 file:rounded-lg file:border-0 file:bg-[#A67C52] file:text-white file:font-semibold hover:file:bg-[#8F6843] file:cursor-pointer"
                    />

                    <p className="text-xs text-slate-500 mt-3">
                      Upload JPG, PNG or another supported image format.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-[#A67C52] hover:bg-[#8F6843] text-white font-semibold py-3.5 sm:py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 transition duration-300"
              >
                Update Profile
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Update;
