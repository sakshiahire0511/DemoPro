
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
  
      {/* Hero Section */}
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full bg-blue-900 px-4 py-2 text-sm text-blue-300">
          Welcome to DemoPro
        </p>

        <h2 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Build Your Future With{" "}
          <span className="text-blue-400">Technology</span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          Create amazing digital experiences with modern web
          technologies. Start your journey with us today.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="rounded-lg bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700">
            Explore More
          </button>

          <button className="rounded-lg border border-gray-500 px-8 py-3 hover:bg-gray-800">
            Learn More
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 py-20 text-center">
        <h2 className="text-4xl font-bold">
          About <span className="text-blue-400">Us</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-gray-400">
          We build modern, responsive, and user-friendly
          websites using the latest technologies.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-gray-900 px-8 py-20">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Our Services
        </h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {[
            {
              title: "Web Development",
              description: "Build fast and responsive websites."
            },
            {
              title: "UI/UX Design",
              description: "Create beautiful user experiences."
            },
            {
              title: "Digital Solutions",
              description: "Grow your business with technology."
            }
          ].map((service, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-700 bg-gray-950 p-8 transition hover:-translate-y-2 hover:border-blue-500"
            >
              <h3 className="mb-4 text-2xl font-bold text-blue-400">
                {service.title}
              </h3>
              <p className="text-gray-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-20 text-center">
        <h2 className="text-4xl font-bold">Contact Us</h2>
        <p className="mt-4 text-gray-400">
          Have a project in mind? Let's work together!
        </p>

        <a
          href="mailto:hello@example.com"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 hover:bg-blue-700"
        >
          Send Message
        </a>
      </section>

  
    </main>
  );
}
