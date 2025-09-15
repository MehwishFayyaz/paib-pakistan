export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="bg-[#1F2937] shadow-lg border-b border-[#00FFFF]">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-widest text-[#00FFFF]">
            PAIB – Pakistan Artificial Intelligence Bureau
          </h1>
          <nav className="space-x-6 font-medium">
            <a href="#about" className="hover:text-[#00FFFF] transition">About</a>
            <a href="#programs" className="hover:text-[#00FFFF] transition">Programs</a>
            <a href="#team" className="hover:text-[#00FFFF] transition">Team</a>
            <a href="#contact" className="hover:text-[#00FFFF] transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-24 bg-gradient-to-r from-black via-[#1F2937] to-black">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-wider text-[#00FFFF] drop-shadow-lg">
          Pakistan Artificial Intelligence Bureau (PAIB)
        </h2>
        <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-300">
          Shaping the future with AI, Robotics, and Innovation — powered by Pakistan’s brightest minds.
        </p>
        <a
          href="#programs"
          className="bg-[#00FFFF] text-black px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transform transition"
        >
          Explore Programs
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto py-20 px-6">
        <h3 className="text-4xl font-bold text-[#00FFFF] mb-6 text-center">About Us</h3>
        <p className="text-lg text-gray-300 leading-relaxed text-center">
          The <span className="text-[#00FFFF] font-semibold">Pakistan Artificial Intelligence Bureau (PAIB)</span> 
          is a futuristic learning and research platform designed to equip the new generation 
          with cutting-edge skills in Artificial Intelligence, Machine Learning, and Robotics. 
          Our mission is to integrate innovation with technology for a smarter tomorrow.
        </p>
      </section>

      {/* Programs Section */}
      <section id="programs" className="bg-[#111827] py-20 px-6">
        <h3 className="text-4xl font-bold text-[#00FFFF] mb-12 text-center">Our Programs</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-[#1F2937] p-8 rounded-2xl shadow-lg text-center border-t-4 border-[#00FFFF] hover:shadow-2xl hover:scale-105 transition">
            <h4 className="text-2xl font-semibold mb-3 text-[#00FFFF]">AI Basics</h4>
            <p className="text-gray-400">
              Learn the core foundations of AI and how intelligent systems are built.
            </p>
          </div>
          <div className="bg-[#1F2937] p-8 rounded-2xl shadow-lg text-center border-t-4 border-[#00FFFF] hover:shadow-2xl hover:scale-105 transition">
            <h4 className="text-2xl font-semibold mb-3 text-[#00FFFF]">Advanced Robotics</h4>
            <p className="text-gray-400">
              Dive into robotics, automation, and deep learning technologies.
            </p>
          </div>
          <div className="bg-[#1F2937] p-8 rounded-2xl shadow-lg text-center border-t-4 border-[#00FFFF] hover:shadow-2xl hover:scale-105 transition">
            <h4 className="text-2xl font-semibold mb-3 text-[#00FFFF]">AI Projects</h4>
            <p className="text-gray-400">
              Work on futuristic projects that integrate AI with real-world innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="max-w-6xl mx-auto py-20 px-6">
        <h3 className="text-4xl font-bold text-[#00FFFF] mb-12 text-center">Our Leadership</h3>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-[#1F2937] p-8 rounded-2xl shadow-xl text-center border-b-4 border-[#00FFFF] hover:scale-105 transition">
            <h4 className="text-2xl font-semibold text-[#00FFFF]">Mian Asif Langrah</h4>
            <p className="text-gray-400 mt-2">Incharge</p>
          </div>
          <div className="bg-[#1F2937] p-8 rounded-2xl shadow-xl text-center border-b-4 border-[#00FFFF] hover:scale-105 transition">
            <h4 className="text-2xl font-semibold text-[#00FFFF]">Tariq Paroya</h4>
            <p className="text-gray-400 mt-2">Director</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#1F2937] text-white py-20 px-6 border-t border-[#00FFFF]">
        <h3 className="text-4xl font-bold mb-6 text-center text-[#00FFFF]">Contact Us</h3>
        <p className="text-center text-lg mb-6 text-gray-300">
          Have questions? Get in touch with us today.
        </p>
        <div className="text-center space-y-2">
          <p>Email: <a href="mailto:mantech.org@gmail.com" className="underline text-[#00FFFF]">mantech.org@gmail.com</a></p>
          <p>Phone: <span className="font-semibold text-[#00FFFF]">0333-7414152</span></p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-6 border-t border-[#00FFFF]">
        <p>© 2025 Pakistan Artificial Intelligence Bureau (PAIB). All rights reserved.</p>
      </footer>
    </div>
  );
}