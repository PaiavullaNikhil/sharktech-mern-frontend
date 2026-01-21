import React from 'react';

const Hero = () => {
  // logos in public/Images (served from /Images/...)
  const clientLogos = [
    { name: 'Microsoft', src: '/Images/Microsoft_logo.png' },
    { name: 'Google', src: '/Images/google-logo.webp' },
    { name: 'Amazon', src: '/Images/Amazon_logo.webp' },
    { name: 'Meta', src: '/Images/meta-logojpg.jpg' },
    { name: 'Netflix', src: '/Images/Netflix-Logo.png' },
    { name: 'Spotify', src: '/Images/Spotify-Logo_RGB_Green.png' },
  ];

  return (
    <section id="home" className="relative">
      <div className="relative min-h-screen flex items-center overflow-hidden">
        {/* bg image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/Images/Hero.webp')" }}
        />
        {/* overlay so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/70" />

      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 bg-white rounded-full border border-gray-200 shadow-sm mb-6 sm:mb-8">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs sm:text-sm md:text-base font-medium text-gray-600">
                Trusted by Fortune 500 Companies
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6 sm:mb-8 text-gray-900" style={{ fontFamily: "var(--font-family-display)" }}>
              Hire Top{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Developers</span>
                <svg className="absolute -bottom-0.5 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 4 150 4 198 10" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
              {' '}on Demand
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0">
              Scale your team with pre-vetted developers from India. 
              700+ skilled engineers ready to build your next product fast and cost-effective.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center lg:justify-start mb-8 sm:mb-12">
              <a href="#contact" className="btn-primary group">
                <span>Hire Developers</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#services" className="btn-secondary group">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                View Our Work
              </a>
            </div>

            {/* social proof */}
            <div className="flex items-center gap-3 sm:gap-5 justify-center lg:justify-start flex-wrap">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white flex items-center justify-center text-xs sm:text-sm font-medium text-gray-600">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                <span className="font-semibold text-gray-900">2500+</span> projects delivered globally
              </div>
            </div>
          </div>

          {/* dashboard mockup - only shows on desktop */}
          <div className="relative hidden lg:block">
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-soft-lg border border-gray-100 p-8 relative z-10">
                {/* fake browser bar */}
                <div className="flex items-center gap-2 mb-5 pb-5 border-b border-gray-100">
                  <div className="flex gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
                    <div className="w-3.5 h-3.5 rounded-full bg-amber-400" />
                    <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm text-gray-500">
                      codecraft.dev/dashboard
                    </div>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="flex gap-5">
                    <div className="flex-1 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5">
                      <div className="text-3xl font-bold text-gray-900">$2.4M</div>
                      <div className="text-base text-gray-600">Revenue Growth</div>
                      <div className="mt-3 flex items-center text-green-600 text-base">
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                        +24%
                      </div>
                    </div>
                    <div className="flex-1 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5">
                      <div className="text-3xl font-bold text-gray-900">98.5%</div>
                      <div className="text-base text-gray-600">Uptime SLA</div>
                      <div className="mt-3 flex items-center text-green-600 text-base">
                        <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Excellent
                      </div>
                    </div>
                  </div>
                  
                  {/* mini chart */}
                  <div className="bg-gray-50 rounded-xl p-5 h-40 flex items-end justify-between gap-3">
                    {[40, 65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-amber-500 to-amber-400 rounded-t"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* floating cards */}
              <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-lg border border-gray-100 animate-float z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Deployed!</div>
                    <div className="text-gray-500 text-sm">Just now</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg border border-gray-100 animate-float z-20" style={{ animationDelay: '-3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">40% Faster</div>
                    <div className="text-gray-500 text-sm">Performance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        </div>
      </div>

      {/* logos strip */}
      <div className="bg-white py-8 sm:py-12">
        <div className="container-custom">
          <p className="text-center text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8 uppercase tracking-wider font-medium">
            Trusted by leading companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-4 sm:gap-x-10 md:gap-x-14">
            {clientLogos.map((logo, index) => (
              <div 
                key={index} 
                className="opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-default scale-75 sm:scale-100"
                title={logo.name}
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-6 sm:h-7 w-auto object-contain select-none"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
