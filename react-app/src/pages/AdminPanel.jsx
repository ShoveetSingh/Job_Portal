import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function AdminPanel() {
  const nav = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL;

  const [email, SetEmail] = useState("");
  const [user, SetUser] = useState([]);
  const [query, setQuery] = useState("");

  const [paidFilter, setPaidFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");

  const [arrow, setArrow] = useState(false);
  const [arr, setArr] = useState(false);

  // Check admin session
  useEffect(() => {
    async function call() {
      try {
        const response = await fetch(`${apiUrl}/check-session`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (data.logged_in === false || data.role !== "admin") {
          nav("/AdminLogin");
        } else {
          SetEmail(data.email);
        }
      } catch (error) {
        console.log(error);
      }
    }

    call();
  }, []);

  // Fetch candidate data
  useEffect(() => {
    if (!email) return;

    async function user_call() {
      try {
        const response = await fetch(`${apiUrl}/user_data`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ Email: email }),
        });

        const user_data = await response.json();

        if (user_data.data) {
          SetUser(user_data.data);
        }
      } catch (error) {
        console.log(error);
      }
    }

    user_call();
  }, [email]);

  // Normalize SQL Server boolean-like values
  function isTrue(value) {
    return (
      value === true ||
      value === 1 ||
      value === "1" ||
      value?.toString().toLowerCase() === "true" ||
      value?.toString().toLowerCase() === "yes"
    );
  }

  function isFalse(value) {
    return (
      value === false ||
      value === 0 ||
      value === "0" ||
      value?.toString().toLowerCase() === "false" ||
      value?.toString().toLowerCase() === "no"
    );
  }

  // Combined search and filtering
  const filteredUsers = user.filter((item) => {
    const search = query.toLowerCase().trim();

    const matchesSearch =
      item.Candidate_ID?.toString().toLowerCase().includes(search) ||
      item.Email?.toLowerCase().includes(search) ||
      item.UserName?.toLowerCase().includes(search) ||
      item.Phone?.toString().includes(search) ||
      item.Profession?.toLowerCase().includes(search);

    // Paid filter
    const matchesPaid =
      paidFilter === "all" ||
      (paidFilter === "yes" && isTrue(item.Paid)) ||
      (paidFilter === "no" && !isTrue(item.Paid));

    // Job status filter
    const matchesJob =
      jobFilter === "all" ||
      (jobFilter === "yes" && isTrue(item.Job_Status)) ||
      (jobFilter === "no" && isFalse(item.Job_Status)) ||
      (jobFilter === "unset" && item.Job_Status == null);

    return matchesSearch && matchesPaid && matchesJob;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Candidate Management
            </h1>

            <p className="text-gray-500 mt-1">
              Manage and view registered candidates.
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="bg-white shadow-sm border rounded-xl px-6 py-4">
              <p className="text-sm text-gray-500">Total Candidates</p>

              <h2 className="text-3xl font-bold text-blue-600">
                {user.length}
              </h2>
            </div>

            <Link
              to="/logout"
              className="inline-flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 shadow-sm transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-lg hover:shadow-red-500/20 active:scale-95"
            >
              Logout
            </Link>
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <label className="text-sm font-semibold text-gray-700">Search:</label>

          <input
            placeholder="Search by id,email,name,number or profession"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />

          <p className="text-sm font-semibold text-gray-400 sm:ml-auto sm:text-right">
            Showing {filteredUsers.length} of {user.length} candidates
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-5 py-4">ID</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Verification</th>
                  <th className="px-5 py-4">Username</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Father Name</th>
                  <th className="px-5 py-4">Address</th>
                  <th className="px-5 py-4">Profession</th>

                  {/* Paid filter */}
                  <th className="px-5 py-4 relative">
                    <div className="flex items-center gap-2">
                      Paid_User
                      <button
                        onClick={() => setArrow(!arrow)}
                        className="hover:text-blue-300 transition"
                      >
                        {arrow ? "▲" : "▼"}
                      </button>
                    </div>

                    {arrow && (
                      <div className="absolute top-full left-4 mt-2 bg-white text-gray-800 shadow-lg border rounded-lg z-50 w-32 overflow-hidden">
                        <button
                          onClick={() => {
                            setPaidFilter("all");
                            setArrow(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          All
                        </button>

                        <button
                          onClick={() => {
                            setPaidFilter("yes");
                            setArrow(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          YES
                        </button>

                        <button
                          onClick={() => {
                            setPaidFilter("no");
                            setArrow(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          NO
                        </button>
                      </div>
                    )}
                  </th>

                  <th className="px-5 py-4">Expected_Salary</th>
                  <th className="px-5 py-4">Apply_for_Post</th>

                  {/* Job status filter */}
                  <th className="px-5 py-4 relative">
                    <div className="flex items-center gap-2">
                      Job_Status
                      <button
                        onClick={() => setArr(!arr)}
                        className="hover:text-blue-300 transition"
                      >
                        {arr ? "▲" : "▼"}
                      </button>
                    </div>

                    {arr && (
                      <div className="absolute top-full left-4 mt-2 bg-white text-gray-800 shadow-lg border rounded-lg z-50 w-32 overflow-hidden">
                        <button
                          onClick={() => {
                            setJobFilter("all");
                            setArr(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          All
                        </button>

                        <button
                          onClick={() => {
                            setJobFilter("yes");
                            setArr(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          Placed
                        </button>

                        <button
                          onClick={() => {
                            setJobFilter("no");
                            setArr(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          Unplaced
                        </button>

                        <button
                          onClick={() => {
                            setJobFilter("unset");
                            setArr(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-blue-50"
                        >
                          Not Set
                        </button>
                      </div>
                    )}
                  </th>

                  <th className="px-5 py-4 text-center">Resume</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((item) => (
                    <tr
                      key={item.Candidate_ID}
                      className="hover:bg-blue-50 transition-colors"
                    >
                      <td className="px-5 py-4 font-semibold text-gray-700">
                        {item.Candidate_ID}
                      </td>

                      <td className="px-5 py-4 text-gray-600">{item.Email}</td>

                      {/* Email verification */}
                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            isTrue(item.Email_Verified)
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {isTrue(item.Email_Verified)
                            ? "Verified"
                            : "Not Verified"}
                        </span>
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-800">
                        {item.UserName || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.Phone || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.Father_Name || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-gray-600 max-w-xs truncate">
                        {item.Address || "N/A"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                          {item.Profession || "N/A"}
                        </span>
                      </td>

                      {/* Paid status */}
                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            isTrue(item.Paid)
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {isTrue(item.Paid) ? "YES" : "NO"}
                        </span>
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-800">
                        {item.Expected_Salary ?? "N/A"}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-800">
                        {item.Apply_for_Post || "N/A"}
                      </td>

                      {/* Job status */}
                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            item.Job_Status == null
                              ? "bg-gray-100 text-gray-600"
                              : isTrue(item.Job_Status)
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.Job_Status == null
                            ? "Not Set"
                            : isTrue(item.Job_Status)
                              ? "Placed"
                              : "Unplaced"}
                        </span>
                      </td>

                      {/* Resume */}
                      <td className="px-5 py-4 text-center">
                        {item.Resume ? (
                          <a
                            href={`${apiUrl}/${item.Resume}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                          >
                            View Resume
                          </a>
                        ) : (
                          <span className="text-gray-400">Not Uploaded</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="13"
                      className="text-center py-12 text-gray-500"
                    >
                      No candidates found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
