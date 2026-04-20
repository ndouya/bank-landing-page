const Hero = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center px-6 py-12 lg:py-0">
      
      {/* 1. Text Content Container */}
      <div className="flex-1 text-center lg:text-left">
        <h1 className="text-4xl lg:text-5xl font-bold text-dark-blue leading-tight">
          Next generation digital banking
        </h1>
        <p className="text-grayish-blue mt-6 mb-8 lg:max-w-md">
          Take your financial life online. Your Easybank account will be a 
          one-stop-shop for spending, saving, budgeting, investing, and much more.
        </p>
        <button className="bg-gradient-to-r from-lime-green to-bright-cyan px-7 py-3 rounded-full text-white font-bold hover:opacity-70 transition-opacity">
          Request Invite
        </button>
      </div>

      {/* 2. Image Container (Placeholder for now) */}
      <div className="flex-1 bg-blue-100 w-full h-64 lg:h-[500px] mt-12 lg:mt-0">
        {/* We will put the mockups here next! */}
        <div className="flex-1 relative min-h-[400px] lg:min-h-[600px] flex items-center justify-center">
  {/* The Background Pattern (Behind) */}
  <img 
    src="/bg-intro-desktop.svg" 
    alt="" 
    className="absolute -top-20 -right-20 z-10 hidden lg:block scale-125"
  />
  
  {/* The Phone Mockups (In Front) */}
  <img 
    src="/image-mockups.png" 
    alt="Phone mockups" 
    className="relative z-20 w-full max-w-[500px] lg:max-w-none lg:absolute lg:-top-24 lg:-right-32"
  />
</div>
      </div>

    </section>
  );
};

export default Hero;