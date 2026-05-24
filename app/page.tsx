 "use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">ResumeAI</h1>

        <div className="flex gap-6 text-gray-300">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <div className="bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm text-gray-300 mb-6">
          AI-Powered Placement Preparation
        </div>

        <h1 className="text-7xl font-bold max-w-5xl leading-tight">
          Crack Placements Faster With AI
        </h1>

        <p className="mt-8 text-xl text-gray-400 max-w-2xl">
          Analyze resumes, improve ATS score, generate interview questions,
          and prepare smarter for placements.
        </p>

        <div className="mt-10 flex gap-5">
          <button
            onClick={() => alert("Welcome to ResumeAI 🚀")}
            className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Start Free
          </button>

          <button className="border border-white/20 px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition">
            Watch Demo
          </button>
        </div>

      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 px-8 pb-24">

        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-2xl font-semibold mb-4">
            ATS Resume Score
          </h2>

          <p className="text-gray-400">
            Get instant AI-powered resume analysis and improve your chances of getting shortlisted.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-2xl font-semibold mb-4">
            AI Interview Questions
          </h2>

          <p className="text-gray-400">
            Generate personalized technical and HR interview questions instantly.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-2xl font-semibold mb-4">
            Placement Analytics
          </h2>

          <p className="text-gray-400">
            Track improvement, analyze skills, and prepare strategically for placements.
          </p>
        </div>

      </section>

      {/* Resume Upload Section */}
      <section className="px-8 pb-32 flex flex-col items-center">

        <h2 className="text-4xl font-bold mb-6">
          Upload Your Resume
        </h2>

        <p className="text-gray-400 mb-8 text-center max-w-xl">
          Upload your resume and get instant AI-powered feedback,
          ATS analysis, and interview preparation suggestions.
        </p>

        <div className="bg-white/5 border border-white/10 p-10 rounded-3xl flex flex-col items-center gap-6 w-full max-w-2xl">

          <input
            type="file"
            className="border border-white/20 rounded-xl p-4 w-full"
          />

          <button
            onClick={() => alert("Resume uploaded successfully 🚀")}
            className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Analyze Resume
          </button>

        </div>

      </section>

    </main>
  );
}