
export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900">
          Contact Us
        </h1>

        <p className="text-gray-600 mt-4">
          Get in touch with us. We would love to hear from you!
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <form className="space-y-5">

          <div>
            <label className="block font-semibold mb-2">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 p-3 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 p-3 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              placeholder="Enter subject"
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full border border-gray-300 p-3 rounded-lg"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white p-3 rounded-lg hover:bg-blue-600"
          >
            Send Message
          </button>

        </form>
      </div>
    </div>
  );
}
