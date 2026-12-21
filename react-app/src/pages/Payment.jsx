import { useState } from "react";
import Profile from "../components/Profile";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { CreditCard, Menu, X } from "lucide-react";

function Payment() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [menuOpen, setMenuOpen] = useState(false);

  const pay = async () => {
    try {
      const res = await fetch(`${apiUrl}/create-order`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Unable to create payment order.");
      }

      const order = await res.json();

      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,

        name: "Job Portal",
        description: "Profile Access Payment",

        handler: async function (response) {
          try {
            const res = await fetch(`${apiUrl}/verify-payment`, {
              method: "POST",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(response),
            });

            const result = await res.json();
            console.log(result);
          } catch (error) {
            console.log(error);
          }
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log(error);
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/jobs", label: "Jobs" },
    { to: "/UpdateProfile", label: "Update-Profile" },
    { to: "/applications", label: "My Applications" },
  ];

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full flex flex-col bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5]">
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
                className="text-md font-semibold text-slate-700 hover:text-[#A67C52] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Profile + Mobile Menu */}
          <div className="flex items-center gap-2  sm:gap-4">
            <div className="flex items-center ">
              <Profile />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-slate-700 hover:text-[#A67C52]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="text-md font-semibold text-slate-700 hover:text-[#A67C52] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Payment Content */}
      <main className="flex-1 w-full flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-300/40 p-6 sm:p-8 md:p-10 text-center">
          {/* Payment Icon */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#F5EBDD] border border-[#D8C3A5]/40 rounded-2xl flex items-center justify-center mx-auto mb-5 sm:mb-6">
            <CreditCard
              size={30}
              strokeWidth={1.8}
              className="text-[#A67C52]"
            />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Complete Your Payment
          </h1>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed mb-7 sm:mb-8">
            Unlock profile updates and resume uploads by completing your
            one-time payment.
          </p>

          {/* Payment Amount */}
          <div className="bg-[#FAF7F2] border border-[#D8C3A5]/40 rounded-xl p-5 sm:p-6 mb-7 sm:mb-8">
            <p className="text-slate-500 text-sm mb-2">One-time Payment</p>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              ₹499
            </h2>

            <p className="text-[#A67C52] font-semibold text-xs mt-3">
              Profile Access
            </p>
          </div>

          {/* Payment Button */}
          <button
            onClick={pay}
            className="w-full bg-[#A67C52] hover:bg-[#8F6843] text-white font-bold text-sm sm:text-base py-3.5 sm:py-4 px-4 rounded-xl shadow-lg shadow-[#A67C52]/20 transition duration-300 hover:-translate-y-0.5"
          >
            Proceed to Pay ₹499
          </button>

          {/* Security Information */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-slate-400 text-xs">
            <span>🔒</span>
            <p>Secure payment powered by Razorpay</p>
          </div>

          <p className="text-slate-400 text-xs mt-6">
            JobSamadhan · Your future starts here
          </p>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Payment;
