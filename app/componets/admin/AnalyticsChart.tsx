// "use client";

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { month: "Jan", users: 30 },
//   { month: "Feb", users: 55 },
//   { month: "Mar", users: 45 },
//   { month: "Apr", users: 75 },
//   { month: "May", users: 65 },
//   { month: "Jun", users: 95 },
//   { month: "Jul", users: 80 },
// ];

// export default function AnalyticsChart() {
//   return (
//     <div className="bg-white rounded-xl p-6">
//       <h3 className="font-semibold mb-6">
//         User Acquisition Analytics
//       </h3>

//       <div className="h-[350px]">
//         <ResponsiveContainer
//           width="100%"
//           height="100%"
//         >
//           <BarChart data={data}>
//             <XAxis dataKey="month" />
//             <Bar
//               dataKey="users"
//               fill="#2563EB"
//               radius={[8, 8, 0, 0]}
//             />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }