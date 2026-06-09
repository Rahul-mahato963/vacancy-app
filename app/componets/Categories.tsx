type Props = {
  categories: string[];
};

export default function Categories({
  categories,
}: Props) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-bold mb-12">
          Explore by Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category}
              className="bg-white border rounded-xl p-8 text-center hover:shadow-lg"
            >
              <h3 className="font-semibold">
                {category}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}