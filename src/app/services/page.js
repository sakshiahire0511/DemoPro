
export default function Services() {
  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900">
          Our Services
        </h1>

        <p className="text-gray-600 mt-4">
          We provide the best services for your business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Web Development
          </h2>
          <p className="text-gray-600">
            We create modern, responsive and professional websites.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            UI/UX Design
          </h2>
          <p className="text-gray-600">
            We design attractive and user-friendly interfaces.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Digital Marketing
          </h2>
          <p className="text-gray-600">
            We help businesses grow through digital marketing.
          </p>
        </div>

      </div>
    </div>
  );
}
