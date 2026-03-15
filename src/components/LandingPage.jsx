function LandingPage({ setActivePage }) {

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/inventory-bg.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-[#4C1D95]/70"></div>

      <div className="relative z-10 w-full max-w-3xl px-6">

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 md:p-12 text-center">

          <div className="flex justify-center mb-6">

            <div className="bg-white p-4 rounded-full shadow-lg ring-4 ring-white/30">
              <img
                src="/images/inventory-logo.png"
                alt="System Logo"
                className="w-14 h-14 md:w-16 md:h-16 object-contain"
              />
            </div>

          </div>


          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-wide">
            iMD
          </h1>


          <p className="text-purple-200 text-sm md:text-base font-medium mb-4">
            Inventory Monitoring Dashboard
          </p>


          <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">
            A modern platform designed to help businesses efficiently manage
            their inventory, monitor stock levels, and track product movement
            in real-time. Improve stock visibility, prevent shortages, and
            streamline inventory operations with a centralized digital system.
          </p>


          <button
            onClick={() => setActivePage("dashboard")}
            className="bg-[#4C1D95] hover:bg-purple-800 transition-all duration-300 text-white font-semibold px-10 py-3 rounded-lg shadow-lg hover:scale-105 active:scale-95"
          >
            Open Inventory System
          </button>


          <p className="text-gray-300 text-xs mt-8 opacity-80">
            IMD © {new Date().getFullYear()} • Smart Inventory Solutions
          </p>

        </div>

      </div>

    </div>
  )
}

export default LandingPage