
export default function About() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">


      {/* About Hero */}
      <section className="px-6 py-24 text-center">
        <h2 className="text-5xl font-extrabold">
          About <span className="text-blue-400">Us</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          Welcome to DemoPro! We are passionate about
          creating modern websites and providing innovative
          digital solutions for businesses.
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 hover:bg-blue-700"
        >
          Back to Home
        </a>
      </section>

      {/* Our Story */}
      <section className="bg-gray-900 px-8 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-3xl font-bold text-blue-400">
            Our Story
          </h2>

          <p className="text-lg leading-8 text-gray-300">
            DemoPro was created with a vision to make
            technology simple, creative, and accessible.
            Our goal is to build high-quality digital
            experiences that help people and businesses grow.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mx-auto grid max-w-6xl gap-8 px-8 py-20 md:grid-cols-2">

        <div className="rounded-xl border border-gray-700 p-8">
          <h3 className="mb-4 text-2xl font-bold text-blue-400">
            Our Mission
          </h3>
          <p className="text-gray-400">
            To provide innovative, reliable, and user-friendly
            web solutions using modern technologies.
          </p>
        </div>

        <div className="rounded-xl border border-gray-700 p-8">
          <h3 className="mb-4 text-2xl font-bold text-blue-400">
            Our Vision
          </h3>
          <p className="text-gray-400">
            To become a trusted digital partner and create
            meaningful experiences through technology.
          </p>
        </div>

      </section>

     

    </main>
  );
}
