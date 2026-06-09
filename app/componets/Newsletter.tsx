export default function Newsletter() {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="bg-blue-600 rounded-3xl p-12 text-center text-white">
        <h2 className="text-4xl font-bold">
          Ready to take the next step?
        </h2>

        <p className="mt-4 text-blue-100">
          Join thousands of professionals and get
          job alerts directly in your inbox.
        </p>

        <div className="max-w-xl mx-auto mt-8 flex gap-3">
          <input
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg text-black"
          />

          <button className="bg-orange-500 px-6 py-3 rounded-lg">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}