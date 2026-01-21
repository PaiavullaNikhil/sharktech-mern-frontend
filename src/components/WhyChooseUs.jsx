import React from 'react';

const WhyChooseUs = () => {
  const stats = [
    "700+ Skilled Developers",
    "97% Client Retention Rate",
    "18+ Years of Experience"
  ];

  // brand names for the scrolling marquee
  const row1 = [
    { name: 'TechFlow', color: '#E91E63' },
    { name: 'Innovate', color: '#1976D2' },
    { name: 'CloudSys', color: '#00897B' },
    { name: 'NexGen', color: '#FF5722' },
    { name: 'Quantum', color: '#9C27B0' },
  ];
  const row2 = [
    { name: 'DataPro', color: '#7B1FA2' },
    { name: 'FinCore', color: '#1A237E' },
    { name: 'SecureNet', color: '#455A64' },
    { name: 'SkyLab', color: '#2196F3' },
    { name: 'Vertex', color: '#4CAF50' },
  ];
  const row3 = [
    { name: 'AppWorks', color: '#C2185B' },
    { name: 'DevStack', color: '#0288D1' },
    { name: 'SmartOps', color: '#388E3C' },
    { name: 'CoreTech', color: '#263238' },
    { name: 'ByteLabs', color: '#673AB7' },
  ];

  const partners = [
    { name: 'Google Partner', icon: 'G' },
    { name: 'ISO Certified', icon: 'ISO' },
    { name: 'AWS Partner', icon: 'AWS' },
    { name: 'Clutch Top', icon: '★' },
    { name: 'Verified', icon: '✓' },
  ];

  return (
    <section id="why-us" className="py-12 sm:py-16 lg:py-28 bg-slate-50">
      <div className="container-custom">
        {/* mobile */}
        <div className="lg:hidden space-y-6">
          <div className="text-center">
            <span className="section-label">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-4">
              Your Vision, Our Engineering Expertise
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
              We craft software that drives growth. At CodeCraft, we help you build faster and scale smarter.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-full transition-colors duration-300 text-sm"
            >
              CONTACT US
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
              500+ Brands Count on Us
            </h3>
            <div className="space-y-3">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{stat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* scrolling brands */}
          <div className="bg-gradient-to-br from-amber-600 via-amber-500 to-amber-400 rounded-xl shadow-lg overflow-hidden py-4">
            <div className="space-y-3">
              <div className="overflow-hidden">
                <div className="flex gap-2 animate-marquee-right">
                  {[...row1, ...row1, ...row1].map((brand, index) => (
                    <div 
                      key={index}
                      className="bg-white/40 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center justify-center flex-shrink-0"
                    >
                      <span 
                        className="text-xs font-bold whitespace-nowrap"
                        style={{ color: brand.color }}
                      >
                        {brand.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden">
                <div className="flex gap-2 animate-marquee-left">
                  {[...row2, ...row2, ...row2].map((brand, index) => (
                    <div 
                      key={index}
                      className="bg-white/30 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center justify-center flex-shrink-0"
                    >
                      <span 
                        className="text-xs font-bold whitespace-nowrap"
                        style={{ color: brand.color }}
                      >
                        {brand.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden">
                <div className="flex gap-2 animate-marquee-right-slow">
                  {[...row3, ...row3, ...row3].map((brand, index) => (
                    <div 
                      key={index}
                      className="bg-white/30 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center justify-center flex-shrink-0"
                    >
                      <span 
                        className="text-xs font-bold whitespace-nowrap"
                        style={{ color: brand.color }}
                      >
                        {brand.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* badges - 3+2 layout on mobile */}
          <div className="sm:hidden space-y-3">
            <div className="flex justify-center gap-3">
              {partners.slice(0, 3).map((partner, index) => (
                <div 
                  key={index}
                  className="px-4 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-500 font-semibold text-xs hover:text-amber-600 hover:border-amber-200 transition-colors duration-300"
                >
                  {partner.name}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-3">
              {partners.slice(3, 5).map((partner, index) => (
                <div 
                  key={index}
                  className="px-4 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-500 font-semibold text-xs hover:text-amber-600 hover:border-amber-200 transition-colors duration-300"
                >
                  {partner.name}
                </div>
              ))}
            </div>
          </div>
          {/* single row on tablet */}
          <div className="hidden sm:flex justify-center items-center gap-6 md:gap-8">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="px-5 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-400 font-semibold text-sm hover:text-amber-600 hover:border-amber-200 transition-colors duration-300"
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>

        {/* desktop - 3 col layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <span className="section-label">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                Why Choose Us
              </span>
              <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
                Your Vision, Our<br /> Engineering Expertise
              </h2>
              <p className="text-base text-gray-600 mb-4 leading-relaxed">
                We build software that fuels growth – fast for startups, secure for enterprises.
              </p>
              <p className="text-base text-gray-600 mb-8 leading-relaxed">
                At CodeCraft, we don't just code; we partner with you to launch products faster, modernize with zero downtime, and scale without the chaos.
              </p>
            </div>
            <div>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-full transition-colors duration-300"
              >
                CONTACT US
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 flex">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col justify-center w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                More Than 500 Brands<br /> Count on Us
              </h3>
              <div className="space-y-5">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* marquee section */}
          <div className="lg:col-span-5 flex">
            <div className="bg-gradient-to-br from-amber-600 via-amber-500 to-amber-400 rounded-2xl shadow-lg overflow-hidden w-full flex flex-col justify-center py-6">
              <div className="space-y-4">
                <div className="overflow-hidden">
                  <div className="flex gap-3 animate-marquee-right">
                    {[...row1, ...row1, ...row1].map((brand, index) => (
                      <div 
                        key={index}
                        className="bg-white/30 backdrop-blur-sm rounded-xl px-6 py-5 flex items-center justify-center flex-shrink-0 min-w-[110px]"
                      >
                        <span 
                          className="text-sm font-bold tracking-tight whitespace-nowrap"
                          style={{ color: brand.color }}
                        >
                          {brand.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden">
                  <div className="flex gap-3 animate-marquee-left">
                    {[...row2, ...row2, ...row2].map((brand, index) => (
                      <div 
                        key={index}
                        className="bg-white/30 backdrop-blur-sm rounded-xl px-6 py-5 flex items-center justify-center flex-shrink-0 min-w-[110px]"
                      >
                        <span 
                          className="text-sm font-bold tracking-tight whitespace-nowrap"
                          style={{ color: brand.color }}
                        >
                          {brand.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden">
                  <div className="flex gap-3 animate-marquee-right-slow">
                    {[...row3, ...row3, ...row3].map((brand, index) => (
                      <div 
                        key={index}
                        className="bg-white/30 backdrop-blur-sm rounded-xl px-6 py-5 flex items-center justify-center flex-shrink-0 min-w-[110px]"
                      >
                        <span 
                          className="text-sm font-bold tracking-tight whitespace-nowrap"
                          style={{ color: brand.color }}
                        >
                          {brand.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex mt-8 justify-end">
          <div className="flex gap-6">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="px-5 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-400 font-semibold text-sm hover:text-amber-600 hover:border-amber-200 transition-colors duration-300"
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
