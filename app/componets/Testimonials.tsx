type Props = {
  testimonials: {
    id: number;
    name: string;
    role: string;
    review: string;
  }[];
};

export default function Testimonials({
  testimonials,
}: Props) {
  return (
    <section className="py-20 bg-[#EEF2FF]">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-bold mb-12">
          Success Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-6"
            >
              <div className="text-yellow-500 mb-4">
                ★★★★★
              </div>

              <p className="text-gray-600">
                {item.review}
              </p>

              <div className="mt-6">
                <h4 className="font-semibold">
                  {item.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}