import Profile from "../components/Profile";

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
    <div>
      <Profile />
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-8 md:p-10 text-center">
          <div className="w-16 h-16 bg-blue-600/20 border border-blue-400/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">💳</span>
          </div>

          <h1 className="text-3xl font-bold text-white mb-3">
            Complete Your Payment
          </h1>

          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Unlock profile updates and resume uploads by completing your
            one-time payment.
          </p>

          <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-6 mb-8">
            <p className="text-gray-400 text-sm mb-2">One-time Payment</p>

            <h2 className="text-5xl font-extrabold text-white">₹499</h2>

            <p className="text-blue-400 text-xs mt-3">Profile Access</p>
          </div>

          <button
            onClick={pay}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5"
          >
            Proceed to Pay ₹499
          </button>

          <div className="flex items-center justify-center gap-2 mt-6 text-gray-500 text-xs">
            <span>🔒</span>
            <p>Secure payment powered by Razorpay</p>
          </div>

          <p className="text-gray-600 text-xs mt-6">
            CareerConnect · Your future starts here
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;
