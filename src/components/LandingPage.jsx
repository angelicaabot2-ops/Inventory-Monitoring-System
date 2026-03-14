function LandingPage({ setActivePage }) {

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/bg.jpg')",
        }}
      />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-[#4C1D95]/70"></div>


      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-3xl px-6">

        {/* GLASS CARD */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 md:p-12 text-center">

          {/* LOGO */}
          <div className="flex justify-center mb-6">

            <div className="bg-white p-4 rounded-full shadow-lg ring-4 ring-white/30">
              <img
                src="/images/commuTrack.png"
                alt="System Logo"
                className="w-14 h-14 md:w-16 md:h-16 object-contain"
              />
            </div>

          </div>


          {/* SYSTEM NAME */}
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-wide">
            CommuTrack
          </h1>


          {/* SUBTITLE */}
          <p className="text-purple-200 text-sm md:text-base font-medium mb-4">
            Barangay Complaint Management System
          </p>


          {/* DESCRIPTION */}
          <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">
            A modern platform that enables barangay officials to efficiently
            manage, monitor, and resolve community complaints. Improve
            transparency, response time, and public service for residents.
          </p>


          {/* BUTTON */}
          <button
            onClick={() => setActivePage("dashboard")}
            className="bg-[#4C1D95] hover:bg-purple-800 transition-all duration-300 text-white font-semibold px-10 py-3 rounded-lg shadow-lg hover:scale-105 active:scale-95"
          >
            Open System
          </button>


          {/* FOOTER */}
          <p className="text-gray-300 text-xs mt-8 opacity-80">
            CommuTrack © {new Date().getFullYear()} • Barangay Digital Services
          </p>

        </div>

      </div>

    </div>
  )
}

export default LandingPage