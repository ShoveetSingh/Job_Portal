import Profile from "../components/Profile";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Payment() {
  const apiUrl = import.meta.env.VITE_API_URL;

  const pay = async () => {
    try {
      const res = await fetch(`${apiUrl}/create-order`, {
        method: "POST",
        credentials: "include",
      });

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

  return (
    <div className="font-['Plus_Jakarta_Sans'] min-h-screen w-full flex flex-col bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EEF5]">
      {/* Profile */}
      <Profile />

      {/* Navigation */}
      <nav className="w-full px-6 md:px-10 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#A67C52] transition-colors"
        >
          <span>←</span>
          Back to Home
        </Link>
      </nav>

      {/* Payment Content */}
      <main className="flex-1 w-full flex items-center justify-center px-5 py-8">
        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-300/40 p-8 md:p-10 text-center">
          <div className="w-16 h-16 bg-[#F5EBDD] border border-[#D8C3A5]/40 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">💳</span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Complete Your Payment
          </h1>

          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            Unlock profile updates and resume uploads by completing your
            one-time payment.
          </p>

          <div className="bg-[#FAF7F2] border border-[#D8C3A5]/40 rounded-xl p-6 mb-8">
            <p className="text-slate-500 text-sm mb-2">One-time Payment</p>

            <h2 className="text-5xl font-extrabold text-slate-900 tracking-tight">
              ₹499
            </h2>

            <p className="text-[#A67C52] font-semibold text-xs mt-3">
              Profile Access
            </p>
          </div>

          <button
            onClick={pay}
            className="w-full bg-[#A67C52] hover:bg-[#8F6843] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#A67C52]/20 transition duration-300 hover:-translate-y-0.5"
          >
            Proceed to Pay ₹499
          </button>

          <div className="flex items-center justify-center gap-2 mt-6 text-slate-400 text-xs">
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
