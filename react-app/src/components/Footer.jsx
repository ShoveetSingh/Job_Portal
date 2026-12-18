function Footer() {
  const sections = [
    {
      title: "Company",
      links: [
        { name: "About us", url: "https://infoedge.in/" },
        { name: "Careers", url: "https://careers.infoedge.com/" },
        { name: "Employer home", url: "https://www.naukri.com/recruit/login" },
        { name: "Credits", url: "https://www.naukri.com/credits" },
      ],
    },
    {
      title: "Help & Support",
      links: [
        {
          name: "Help center",
          url: "https://www.naukri.com/faq/job-seeker?utm_source=footer",
        },
        {
          name: "Summons/Notices",
          url: "https://w5.naukri.com/summons-notices-form/",
        },
        { name: "Grievances", url: "https://w5.naukri.com/grievances-form/" },
        {
          name: "Report issue",
          url: "https://w5.naukri.com/fdbck/main/feedback.php?app_id=15",
        },
      ],
    },
    {
      title: "Legal & Safety",
      links: [
        { name: "Privacy policy", url: "https://www.naukri.com/privacypolicy" },
        {
          name: "Terms & conditions",
          url: "https://www.naukri.com/termsconditions",
        },
        {
          name: "Fraud alert",
          url: "https://www.naukri.com/imposter/report-fake-job-recruiter",
        },
        {
          name: "Trust & safety",
          url: "https://www.naukri.com/jobsearch/trust-safety",
        },
      ],
    },
  ];

  return (
    <footer className="w-full  bg-[#172033] text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Job<span className="text-[#D8C3A5]">Samadhan</span>
            </h2>

            <p className="text-sm leading-7 text-slate-400 max-w-sm">
              Discover opportunities. Build your future. JobSamadhan helps job
              seekers discover opportunities and take the next step in their
              careers.
            </p>
          </div>

          {/* Footer Links */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-bold text-lg mb-5">
                {section.title}
              </h3>

              <ul className="space-y-4 text-sm">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#D8C3A5] transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400 text-center">
            © {new Date().getFullYear()} JobSamadhan. All rights reserved.
          </p>

          <p className="text-sm text-slate-400">
            Discover opportunities. Build your future.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
