

export default function Footer() {
  return (
    // <footer className="bg-white border-t">
    //   <div className="container mx-auto px-6 py-14">
    //     <div className="grid md:grid-cols-4 gap-8">
    //       <div>
    //         <h3 className="font-bold text-xl">
    //           VacancyHub Nepal
    //         </h3>

    //         <p className="text-gray-500 mt-3">
    //           Connecting Nepalese talent with top
    //           employers.
    //         </p>
    //       </div>

    //       <div>
    //         <h4 className="font-semibold mb-4">
    //           Job Seekers
    //         </h4>

    //         <ul className="space-y-2 text-gray-500">
    //           <li>Browse Jobs</li>
    //           <li>Create Resume</li>
    //           <li>Career Advice</li>
    //         </ul>
    //       </div>

    //       <div>
    //         <h4 className="font-semibold mb-4">
    //           Employers
    //         </h4>

    //         <ul className="space-y-2 text-gray-500">
    //           <li>Post a Job</li>
    //           <li>Search Talent</li>
    //           <li>Pricing Plans</li>
    //         </ul>
    //       </div>

    //       <div>
    //         <h4 className="font-semibold mb-4">
    //           Legal
    //         </h4>

    //         <ul className="space-y-2 text-gray-500">
    //           <li>Privacy Policy</li>
    //           <li>Terms of Service</li>
    //           <li>Contact Us</li>
    //         </ul>
    //       </div>
    //     </div>

    //     <div className="border-t mt-10 pt-6 text-center text-gray-500">
    //       © 2025 VacancyHub Nepal. All rights reserved.
    //     </div>
    //   </div>
    // </footer>

    <footer className="bg-slate-900 text-white">
  <div className="container mx-auto px-6 py-14">
    <div className="grid md:grid-cols-4 gap-8">

      {/* Company */}
      <div>
        <h3 className="font-bold text-2xl text-blue-400">
          Vacancy In Nepal
        </h3>

        <p className="text-slate-300 mt-3">
          Connecting Nepalese talent with top employers and helping
          companies find the right candidates.
        </p>
      </div>

      {/* Job Seekers */}
      <div>
        <h4 className="font-semibold mb-4 text-white">
          Job Seekers
        </h4>

        <ul className="space-y-2 text-slate-300">
          <li className="hover:text-blue-400 cursor-pointer">
            Browse Jobs
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            Create Resume
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            Career Advice
          </li>
        </ul>
      </div>

      {/* Employers */}
      <div>
        <h4 className="font-semibold mb-4 text-white">
          Employers
        </h4>

        <ul className="space-y-2 text-slate-300">
          <li className="hover:text-blue-400 cursor-pointer">
            Post a Job
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            Search Talent
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            Pricing Plans
          </li>
        </ul>
      </div>

      {/* Legal */}
      <div>
        <h4 className="font-semibold mb-4 text-white">
          Legal
        </h4>

        <ul className="space-y-2 text-slate-300">
          <li className="hover:text-blue-400 cursor-pointer">
            Privacy Policy
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            Terms of Service
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            Contact Us
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-slate-700 mt-10 pt-6 text-center text-slate-400">
      © 2025 Vacancy In Nepal. All rights reserved.
    </div>
  </div>
</footer>
  );
}