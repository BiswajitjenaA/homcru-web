export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            "Choose a Service",
            "Get a Verified Professional",
            "Relax While We Deliver",
          ].map((step, index) => (
            <div key={step} className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

