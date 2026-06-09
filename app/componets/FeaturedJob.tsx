export default function FeaturedJob() {
  return (
    <section className="container mx-auto px-6 py-16">
      <div className="bg-orange-50 rounded-3xl p-10">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <div >
            <img src="/logos/rahu.jpg" className="h-110 w-100 object-cover"/>
          </div>

          <div className="lg:col-span-2">
            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs">
              FEATURED EMPLOYER
            </span>

            <h2 className="text-3xl font-bold mt-4">
              Project Coordinator
            </h2>

            <h3 className="text-blue-600 font-semibold mt-2">
              Rise Development Partners
            </h3>

            <p className="text-gray-600 mt-4">
              We are looking for a dynamic Project Coordinator
              to lead sustainable infrastructure initiatives.
            </p>

            <div className="flex gap-3 mt-6 flex-wrap">
              <span className="border px-3 py-1 rounded-md">
                Project Management
              </span>

              <span className="border px-3 py-1 rounded-md">
                Leadership
              </span>

              <span className="border px-3 py-1 rounded-md">
                Sustainability
              </span>
            </div>

            <div className="flex gap-4 mt-8">
              <button className="bg-orange-500 text-white px-6 py-3 rounded-lg">
                Apply Now
              </button>

              <button className="border border-orange-500 px-6 py-3 rounded-lg">
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}