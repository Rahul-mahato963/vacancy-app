type JobCardProps = {
  title: string;
  company: string;
  salary: string;
  skills: string[];
};

export default function JobCard({
  title,
  company,
  salary,
  skills,
}: JobCardProps) {
  return (
    <div className="border rounded-xl p-5 hover:shadow-lg transition">
      <h3 className="font-semibold text-lg">{title}</h3>

      <p className="text-gray-500 mt-1">{company}</p>

      <div className="flex flex-wrap gap-2 my-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <span className="font-semibold">{salary}</span>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Apply Now
        </button>
      </div>
    </div>
  );
}