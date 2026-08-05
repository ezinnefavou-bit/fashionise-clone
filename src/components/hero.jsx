function Hero(){
    return(
        <>

<section className="relative h-[700px]">
      
      <img
        src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
        alt="Fashion Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <p className="uppercase tracking-[5px] text-sm mb-4">
          Fashion
        </p>

        <h1 className="text-3xl font-bold leading-tight max-w-4xl">
          How to unlock creativity % make
          <br />
          something useful?
        </h1>

        <p className="mt-6 text-lg">
          January 15, 2026 • By Favour
        </p>
      </div>

      
    </section>


        </>
    )
}
export default Hero;