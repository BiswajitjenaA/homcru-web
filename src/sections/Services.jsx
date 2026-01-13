export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            "Home Cleaning",
            "Plumbing",
            "Electrical",
            "AC Repair",
            "Painting",
            "Appliance Repair",
          ].map((service) => (
            <div
              key={service}
              className="p-6 border rounded-xl hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold">{service}</h3>
              <p className="text-gray-600 mt-2">
                Professional and verified experts at your doorstep.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
