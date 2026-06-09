
// "use client";

// const hotJobsData = [
//   { title: "Technical Support Officer", company: "VacancyHub Direct", days: "2 Days" },
//   { title: "Request for Quotation Officer", company: "Partner NGO", days: "3 Days" },
//   { title: "M&E Lead", company: "USAID Project", days: "1 Day" },
//   { title: "Communication Associate", company: "UN Women Nepal", days: "4 Days" },
//   { title: "SEO Expert", company: "Digital Agency", days: "5 Days" },
// ];

// const featuredJobs = [
//   {
//     title: "Project Coordinator",
//     company: "Rise Development Partners",
//     location: "Biratnagar",
//     salary: "NPR 70k–90k",
//     type: "Contract",
//     status: "Today",
//     isNew: true,
//   },
//   {
//     title: "Senior Frontend Engineer",
//     company: "Himalayan Tech Labs",
//     location: "Kathmandu",
//     salary: "NPR 90k–130k",
//     type: "Full Time",
//     status: "2 Days Left",
//     isNew: true,
//   },
//   {
//     title: "Backend Developer",
//     company: "NexaPay Systems",
//     location: "Remote",
//     salary: "NPR 100k–150k",
//     type: "Remote",
//     status: "5 Days Left",
//     isNew: false,
//   },
// ];

// import Link from "next/link";
// import { useEffect, useState } from "react";

// const featuredCompanies = ["Google", "Microsoft", "Amazon", "Netflix", "Meta", "Spotify"];

// const categories = [
//   { name: "Software Development", icon: "💻", count: "340+" },
//   { name: "UI/UX Design", icon: "🎨", count: "120+" },
//   { name: "Marketing", icon: "📣", count: "95+" },
//   { name: "Finance", icon: "💰", count: "80+" },
//   { name: "Data Science", icon: "📊", count: "160+" },
//   { name: "AI / ML", icon: "🤖", count: "210+" },
//   { name: "Cyber Security", icon: "🔒", count: "75+" },
//   { name: "DevOps", icon: "⚙️", count: "130+" },
// ];

// const tickerJobs = [
//   "Senior Frontend Engineer @ Himalayan Tech Labs",
//   "Finance & Admin Officer @ Community Health Nepal",
//   "Digital Marketing Specialist @ Peak Media Group",
//   "Project Coordinator @ Rise Development Partners",
//   "UI/UX Designer @ CloudBridge Studio",
// ];

// const jobs = [
//   {
//     title: "Senior Frontend Engineer",
//     company: "Himalayan Tech Labs",
//     location: "Kathmandu",
//     type: "Full Time",
//     logo: "HT",
//     salary: "NPR 90k–130k",
//     isNew: true,
//     tags: ["React", "Next.js", "TypeScript"],
//   },
//   {
//     title: "Backend Developer",
//     company: "NexaPay Systems",
//     location: "Kathmandu",
//     type: "Full Time",
//     logo: "NP",
//     salary: "NPR 100k–150k",
//     isNew: true,
//     tags: ["Node.js", "PostgreSQL", "AWS"],
//   },
//   {
//     title: "UI/UX Designer",
//     company: "CloudBridge Studio",
//     location: "Remote",
//     type: "Remote",
//     logo: "CB",
//     salary: "NPR 60k–85k",
//     isNew: false,
//     tags: ["Figma", "Prototyping", "UX Research"],
//   },
//   {
//     title: "AI Engineer",
//     company: "DataNest Labs",
//     location: "Kathmandu",
//     type: "Full Time",
//     logo: "DN",
//     salary: "NPR 150k–200k",
//     isNew: true,
//     tags: ["Python", "LangChain", "MLOps"],
//   },
// ];

// export default function Home() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [hotJobs, setHotJobs] = useState(hotJobsData);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setHotJobs((prev) => {
//         const updated = [...prev];
//         const last = updated.pop();
//         if (last) updated.unshift(last);
//         return updated;
//       });
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % featuredJobs.length);
//     }, 3500);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-50">
     

//       {/* Hero */}
//       <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 pb-16">
//         {/* Top hero content */}
//         <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
//           <span className="inline-block bg-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6">
//             🇳🇵 Nepal's Smart Job Portal
//           </span>
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left: headline + search */}
//             <div>
//               <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
//                 Find Your
//                 <span className="block bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
//                   Dream Career
//                 </span>
//               </h1>
//               <p className="text-slate-400 mt-5 text-lg max-w-md">
//                 Search thousands of openings by role, company, and location across Nepal.
//               </p>

//               <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-3 mt-8 flex flex-col md:flex-row gap-3">
//                 <input
//                   type="text"
//                   placeholder="Job title, skills or company..."
//                   className="flex-1 px-4 py-3 bg-white rounded-xl outline-none text-slate-900 text-sm"
//                 />
//                 <select className="bg-white rounded-xl px-4 py-3 text-sm text-slate-700 outline-none">
//                   <option>All Locations</option>
//                   <option>Kathmandu</option>
//                   <option>Pokhara</option>
//                   <option>Remote</option>
//                 </select>
//                 <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap">
//                   Search Jobs
//                 </button>
//               </div>

//               <div className="flex flex-wrap gap-2 mt-5">
//                 {["React", "Next.js", "Node.js", "AI", "Remote"].map((item) => (
//                   <span
//                     key={item}
//                     className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer text-white text-xs border border-white/20 transition"
//                   >
//                     {item}
//                   </span>
//                 ))}
//               </div>

//               <div className="flex gap-10 mt-10">
//                 {[
//                   { value: "1,240+", label: "Active Jobs" },
//                   { value: "420+", label: "Companies" },
//                   { value: "18k+", label: "Monthly Seekers" },
//                 ].map((stat) => (
//                   <div key={stat.label}>
//                     <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
//                     <p className="text-slate-400 text-sm mt-0.5">{stat.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Right: Hot Jobs + Featured Vacancy stacked */}
//             <div className="flex flex-col gap-4">
//               {/* Hot Jobs */}
//               <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
//                 <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
//                   <h3 className="font-bold text-sm text-orange-400 tracking-wide uppercase">🔥 Hot Jobs</h3>
//                   <span className="text-xs text-slate-400">Auto-rotating</span>
//                 </div>
//                 <div>
//                   {hotJobs.map((job, index) => (
//                     <div
//                       key={`${job.title}-${index}`}
//                       className="flex gap-3 px-5 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition cursor-pointer"
//                     >
//                       <div
//                         className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
//                           index < 2 ? "bg-orange-500/20 text-orange-400" : "bg-blue-500/20 text-blue-400"
//                         }`}
//                       >
//                         {index + 1}
//                       </div>
//                       <div className="min-w-0">
//                         <h4 className="font-medium text-sm text-white truncate">{job.title}</h4>
//                         <p className="text-xs text-slate-400 mt-0.5">
//                           {job.company} · {job.days} left
//                         </p>
//                       </div>
//                       <span className="ml-auto text-xs text-slate-500 shrink-0 self-center">→</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Featured Vacancy Carousel */}
//               <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-800/60 to-indigo-900/60 border border-white/10 p-6">
//                 <div className="absolute top-4 right-4 w-24 h-24 bg-white/5 rounded-full pointer-events-none" />
//                 <div className="absolute bottom-0 right-16 w-16 h-16 bg-white/5 rounded-full pointer-events-none" />

//                 <div key={currentSlide} className="animate-[fadeIn_.4s_ease] relative z-10">
//                   <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-xs font-semibold uppercase">
//                     ⚡ Featured Vacancy
//                   </div>
//                   <h2 className="text-2xl font-bold text-white mt-4 leading-snug">
//                     {featuredJobs[currentSlide].title}
//                   </h2>
//                   <p className="text-slate-300 text-sm mt-2">
//                     {featuredJobs[currentSlide].company} · {featuredJobs[currentSlide].location}
//                   </p>
//                   <p className="text-orange-400 font-semibold text-sm mt-1">
//                     {featuredJobs[currentSlide].salary}
//                   </p>
//                   <div className="flex flex-wrap gap-2 mt-4">
//                     <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs">
//                       {featuredJobs[currentSlide].type}
//                     </span>
//                     <span className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-xs">
//                       {featuredJobs[currentSlide].status}
//                     </span>
//                     {featuredJobs[currentSlide].isNew && (
//                       <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs">
//                         New
//                       </span>
//                     )}
//                   </div>
//                   <button className="mt-5 bg-orange-500 hover:bg-orange-600 text-white text-sm px-5 py-2 rounded-xl font-semibold transition">
//                     Apply Now →
//                   </button>
//                 </div>

//                 {/* Dots */}
//                 <div className="flex gap-2 mt-5 relative z-10">
//                   {featuredJobs.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => setCurrentSlide(index)}
//                       className={`h-1.5 rounded-full transition-all ${
//                         currentSlide === index ? "w-6 bg-orange-500" : "w-1.5 bg-white/30"
//                       }`}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Ticker */}
//         <div className="bg-sky-800/60 border-y border-white/10 overflow-hidden py-2.5 w-full mt-2">
//           <div className="flex whitespace-nowrap animate-ticker">
//             {[...tickerJobs, ...tickerJobs].map((job, index) => (
//               <div key={index} className="flex items-center text-white/80 px-10 text-sm font-medium">
//                 <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-3 shrink-0"></span>
//                 {job}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto px-6 py-16">
       

        

//         {/* Jobs Layout */}
//         <div className="grid lg:grid-cols-[280px_1fr] gap-8">
//           {/* Sidebar */}
//           <aside className="space-y-5">
//             <div className="bg-white rounded-2xl p-5 border">
//               <h3 className="font-bold text-base mb-4">🔥 Trending Searches</h3>
//               <div className="space-y-2.5">
//                 {["Senior React Developer", "AI Engineer", "Product Designer", "DevOps Engineer", "Data Scientist"].map((t) => (
//                   <div key={t} className="flex items-center justify-between text-sm text-slate-600 hover:text-blue-600 cursor-pointer transition">
//                     <span>{t}</span>
//                     <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">→</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
//               <h3 className="text-xl font-bold">Hiring?</h3>
//               <p className="mt-2 text-blue-100 text-sm leading-relaxed">
//                 Post jobs and reach thousands of qualified candidates across Nepal.
//               </p>
//               <button className="w-full h-11 bg-white text-blue-700 rounded-xl mt-5 font-semibold text-sm hover:bg-blue-50 transition">
//                 Post a Job →
//               </button>
//             </div>

//             <div className="bg-white rounded-2xl p-5 border">
//               <h3 className="font-bold text-base mb-4">Filter by Type</h3>
//               <div className="space-y-2">
//                 {["Full Time", "Part Time", "Remote", "Contract", "Internship"].map((type) => (
//                   <label key={type} className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer hover:text-slate-900">
//                     <input type="checkbox" className="rounded" />
//                     {type}
//                   </label>
//                 ))}
//               </div>
//             </div>
//           </aside>

//           {/* Jobs */}
//           <section>
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h2 className="text-3xl font-bold">Featured Jobs</h2>
//                 <p className="text-slate-500 text-sm mt-1">Showing {jobs.length} latest openings</p>
//               </div>
//               <button className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition">
//                 View All Jobs →
//               </button>
//             </div>

//             <div className="grid md:grid-cols-2 gap-5">
//               {jobs.map((job, index) => (
//                 <div
//                   key={index}
//                   className="group bg-white rounded-2xl p-6 border hover:shadow-xl hover:border-blue-400 transition cursor-pointer"
//                 >
//                   <div className="flex justify-between items-start">
//                     <div className="flex gap-3 items-center">
//                       <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center font-bold text-blue-700 text-sm shrink-0">
//                         {job.logo}
//                       </div>
//                       <div>
//                         <h3 className="font-bold text-base group-hover:text-blue-600 transition">{job.title}</h3>
//                         <p className="text-slate-500 text-sm">{job.company}</p>
//                       </div>
//                     </div>
//                     {job.isNew && (
//                       <span className="bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-semibold shrink-0">New</span>
//                     )}
//                   </div>

//                   <div className="flex flex-wrap gap-1.5 mt-4">
//                     {job.tags.map((tag) => (
//                       <span key={tag} className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-xs">{tag}</span>
//                     ))}
//                   </div>

//                   <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-100">
//                     <div className="flex items-center gap-4 text-sm text-slate-500">
//                       <span>📍 {job.location}</span>
//                       <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full text-xs font-medium">{job.type}</span>
//                     </div>
//                     <span className="font-bold text-orange-500 text-sm">{job.salary}</span>
//                   </div>

//                   <Link href="/jobs">
//                   <button className="w-full h-10 rounded-xl bg-slate-950 text-white mt-4 text-sm font-semibold group-hover:bg-blue-600 transition">
//                     Apply Now
//                   </button>
//                   </Link>
                  
//                 </div>
//               ))}
//             </div>
//           </section>
//         </div>


//          {/* Stats */}
//         <section className="grid md:grid-cols-4 gap-5 mb-20 mt-5">
//           {[
//             { value: "12K+", label: "Active Jobs", icon: "💼" },
//             { value: "850+", label: "Companies", icon: "🏢" },
//             { value: "35K+", label: "Job Seekers", icon: "👥" },
//             { value: "98%", label: "Success Rate", icon: "✅" },
//           ].map((item) => (
//             <div key={item.label} className="bg-white rounded-2xl p-6 shadow-sm border flex items-center gap-4">
//               <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
//                 {item.icon}
//               </div>
//               <div>
//                 <h3 className="text-3xl font-black text-blue-600">{item.value}</h3>
//                 <p className="text-slate-500 text-sm mt-0.5">{item.label}</p>
//               </div>
//             </div>
//           ))}
//         </section>

//          {/* Categories */}
       
//          <section className="mb-24">
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h2 className="text-3xl font-bold">Browse Categories</h2>
//               <p className="text-slate-500 mt-1">Explore roles across every industry</p>
//             </div>
//             <button className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition">View All →</button>
//           </div>
//           <div className="grid md:grid-cols-4 gap-4">
//             {categories.map((category) => (
//               <div
//                 key={category.name}
//                 className="bg-white rounded-2xl border p-6 hover:border-blue-400 hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer group"
//               >
//                 <span className="text-2xl">{category.icon}</span>
//                 <h3 className="font-bold text-base mt-3 group-hover:text-blue-600 transition">{category.name}</h3>
//                 <p className="text-slate-500 text-sm mt-1">{category.count} Open Positions</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Featured Companies */}
//         <section className="mb-24">
//           <div className="text-center mb-10">
//             <h2 className="text-3xl font-bold">Trusted By Top Companies</h2>
//             <p className="text-slate-500 mt-2">Join thousands of professionals working at leading organizations</p>
//           </div>
//           <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
//             {featuredCompanies.map((company) => (
//               <div key={company} className="bg-white rounded-2xl border p-6 text-center hover:shadow-lg hover:-translate-y-0.5 transition cursor-pointer">
//                 <div className="w-10 h-10 bg-slate-100 rounded-xl mx-auto mb-3 flex items-center justify-center font-bold text-slate-600 text-sm">
//                   {company[0]}
//                 </div>
//                 <h3 className="font-semibold text-sm text-slate-700">{company}</h3>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Newsletter */}
//         <section className="mt-20">
//           <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-12 text-center text-white relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
//             <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />
//             <div className="relative z-10">
//               <span className="bg-white/20 text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide">Job Alerts</span>
//               <h2 className="text-4xl font-bold mt-4">Never Miss an Opportunity</h2>
//               <p className="mt-3 text-blue-100 max-w-md mx-auto">
//                 Get personalized job alerts delivered directly to your inbox based on your skills and preferences.
//               </p>
//               <div className="max-w-md mx-auto mt-8 flex gap-3">
//                 <input
//                   placeholder="Enter your email address..."
//                   className="flex-1 h-12 rounded-xl px-4 text-slate-900 text-sm outline-none"
//                 />
//                 <button className="px-6 bg-orange-500 hover:bg-orange-600 rounded-xl font-semibold text-sm transition whitespace-nowrap">
//                   Subscribe
//                 </button>
//               </div>
//               <p className="text-blue-200 text-xs mt-3">No spam. Unsubscribe anytime.</p>
//             </div>
//           </div>
//         </section>

        
//       </main>

//       {/* Footer */}
//       <footer className="bg-slate-950 text-white py-12 mt-10">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
//             <div>
//               <h2 className="text-xl font-bold">
//                 Vacancy<span className="text-orange-500">Hub</span>
//               </h2>
//               <p className="text-slate-400 mt-2 text-sm leading-relaxed">
//                 Nepal's smart job portal connecting talent with opportunity.
//               </p>
//             </div>
//             {[
//               { title: "For Job Seekers", links: ["Browse Jobs", "Top Companies", "Career Resources", "Salary Guide"] },
//               { title: "For Employers", links: ["Post a Job", "Browse Candidates", "Pricing", "Hiring Solutions"] },
//               { title: "Company", links: ["About Us", "Blog", "Careers", "Contact"] },
//             ].map((col) => (
//               <div key={col.title}>
//                 <h4 className="font-semibold text-sm text-slate-300 mb-3">{col.title}</h4>
//                 <ul className="space-y-2">
//                   {col.links.map((link) => (
//                     <li key={link}>
//                       <a href="#" className="text-slate-500 hover:text-white text-sm transition">{link}</a>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//           <div className="flex justify-between items-center pt-6 text-slate-500 text-xs">
//             <span>© 2025 VacancyHub. All rights reserved.</span>
//             <span>Made with ❤️ for Nepal</span>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }



const tickerJobs = [
  "Senior Frontend Engineer @ Himalayan Tech Labs",
  "Finance & Admin Officer @ Community Health Nepal",
  "Digital Marketing Specialist @ Peak Media Group",
  "Project Coordinator @ Rise Development Partners",
  "UI/UX Designer @ CloudBridge Studio",
];

const companyLogos = [
  "/logos/hero.jpg",
  "/logos/rahu.jpg",
  "/logos/globe.svg",
 "/logo/certificate.jpg"
];

import Hero from "./componets/Hero"; 
import FeaturedJob from "./componets/FeaturedJob";
import Categories from "./componets/Categories";
import Testimonials from "./componets/Testimonials";
import Newsletter from "./componets/Newsletter";
import Footer from "./componets/Footer";
import { jobs } from "./data/jobs"; 
import { categories } from "./data/categories";
import { testimonials } from "./data/testimonials"; 
import { stats } from "./data/stats"; 
import Image from "next/image";
import Navbar from "./componets/navbar";

export default function HomePage() {
  return (
    <main className="bg-white">
      <Navbar/>
     
      {/* Hero Section */}
      <Hero />


        {/* Ticker */}
        <div className="bg-blue-800 border-white/10 overflow-hidden py-2.5 w-full">
           <div className="flex whitespace-nowrap animate-ticker">
             {[...tickerJobs, ...tickerJobs].map((job, index) => (
              <div key={index} className="flex items-center text-white/80 px-10 text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-3 shrink-0"></span>
                {job}
              </div>
            ))}
          </div>
        </div>

      {/* Stats */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border p-6 text-center"
            >
              <h3 className="text-3xl font-bold text-blue-600">
                {item.value}
              </h3>
              <p className="text-gray-500 mt-2 uppercase text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>



      

      

      {/* Featured Job */}
      <FeaturedJob />

      {/* Recommended Jobs */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters */}
          <aside className="bg-white border rounded-xl p-6 h-fit">
            <h3 className="font-semibold mb-4">Filters</h3>

            <div className="space-y-3">
              <label className="flex gap-2">
                <input type="checkbox" />
                Full Time
              </label>

              <label className="flex gap-2">
                <input type="checkbox" />
                Contract
              </label>

              <label className="flex gap-2">
                <input type="checkbox" />
                Remote
              </label>

              <label className="flex gap-2">
                <input type="checkbox" />
                Internship
              </label>
            </div>
            
             <div className="mt-8">
    <h4 className="font-semibold text-sm mb-4">
      Top Companies
    </h4>

    <div className="grid grid-cols-3 gap-3">
      {companyLogos.map((logo, index) => (
        <div
          key={index}
          className="border rounded-lg p-2 flex items-center justify-center hover:shadow-md transition"
        >
          <img
            src={logo}
            alt="Company Logo"
            className="h-8 w-auto object-contain"
          />
        </div>
      ))}
    </div>
  </div>
</aside>
          

          {/* Job Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">
                  Recommended For You
                </h2>

                <p className="text-gray-500">
                  Latest opportunities
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="border rounded-xl p-5 hover:shadow-md transition"
                >
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold">
                        {job.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 my-4">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">
                      {job.salary}
                    </span>

                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg">
                Show More Opportunities
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <Categories categories={categories} />

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} />

      {/* Newsletter */}
      <Newsletter />

      {/* Mobile App Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-4">
              Job Search on the Go
            </h2>

            <p className="text-gray-600 mb-8">
              Download our mobile app to track
              applications and receive instant
              notifications.
            </p>

            <div className="flex gap-4">
              <button className="bg-black text-white px-5 py-3 rounded-xl">
                App Store
              </button>

              <button className="bg-black text-white px-5 py-3 rounded-xl">
                Play Store
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img src="/logos/mobile.jpg" />
            {/* <div className="w-[250px] h-[500px] rounded-[40px] border-[10px] border-slate-900 bg-white shadow-2xl" /> */}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}