import React, { useState } from 'react';

// Main App component
export default function App() {
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Define dropdown menu items
  const features = [
    { name: 'Todo List', icon: '📝' },
    { name: 'Calendar', icon: '📅' },
    { name: 'Reminders', icon: '🔔' },
    { name: 'Planning', icon: '⏰' },
  ];

  const company = [
    { name: 'History' },
    { name: 'Our Team' },
    { name: 'Blog' },
  ];
  
  // Placeholder for client logos from the image
  const clientLogos = [
    { name: 'databiz', src: 'client-databiz.svg' },
    { name: 'audiophile', src: 'client-audiophile.svg' },
    { name: 'meet', src: 'client-meet.svg' },
    { name: 'maker', src: 'client-maker.svg' },
  ];

  return (
    <div className="bg-white font-inter min-h-screen">
      {/* Existing Navbar from previous step */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">Snap</span>
            <span className="text-3xl font-bold text-black">Snap</span>
          </a>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-12">
          
          <div
            className="relative"
            onMouseEnter={() => setIsFeaturesOpen(true)}
            onMouseLeave={() => setIsFeaturesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900"
            >
              Features
              <svg
                className={`h-5 w-5 flex-none text-gray-400 transform transition-transform duration-200 ${isFeaturesOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
            {isFeaturesOpen && (
              <div className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-[200px] rounded-3xl bg-white p-4 shadow-xl">
                <div className="rounded-2xl bg-white p-2">
                  {features.map((item) => (
                    <a
                      key={item.name}
                      href="#"
                      className="flex items-center gap-x-2 rounded-lg p-2 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-50"
                    >
                      <span className="h-6 w-6 text-xl">{item.icon}</span>
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setIsCompanyOpen(true)}
            onMouseLeave={() => setIsCompanyOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900"
            >
              Company
              <svg
                className={`h-5 w-5 flex-none text-gray-400 transform transition-transform duration-200 ${isCompanyOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
            {isCompanyOpen && (
              <div className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-[200px] rounded-3xl bg-white p-4 shadow-xl">
                <div className="rounded-2xl bg-white p-2">
                  {company.map((item) => (
                    <a
                      key={item.name}
                      href="#"
                      className="flex items-center rounded-lg p-2 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-50"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
            Careers
          </a>
          <a href="#" className="text-sm font-semibold leading-6 text-gray-900">
            About
          </a>
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-x-6">
          <a href="#" className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-500">
            Login
          </a>
          <a
            href="#"
            className="rounded-full border-2 border-gray-900 px-6 py-2.5 text-sm font-semibold text-gray-900 transition-colors duration-200 ease-in-out hover:bg-gray-900 hover:text-white"
          >
            Register
          </a>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 z-10"></div>
          <div className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">Snap</span>
                <span className="text-3xl font-bold text-black">snap</span>
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <div className="relative">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                    >
                      Features
                      <svg
                        className={`h-5 w-5 flex-none transition-transform duration-200 ${isFeaturesOpen ? 'rotate-180' : ''}`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {isFeaturesOpen && (
                      <div className="mt-2 space-y-2">
                        {features.map((item) => (
                          <a
                            key={item.name}
                            href="#"
                            className="flex items-center rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                          >
                            <span className="h-6 w-6 text-xl mr-2">{item.icon}</span>
                            {item.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="relative">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      onClick={() => setIsCompanyOpen(!isCompanyOpen)}
                    >
                      Company
                      <svg
                        className={`h-5 w-5 flex-none transition-transform duration-200 ${isCompanyOpen ? 'rotate-180' : ''}`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {isCompanyOpen && (
                      <div className="mt-2 space-y-2">
                        {company.map((item) => (
                          <a
                            key={item.name}
                            href="#"
                            className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                          >
                            {item.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Careers
                  </a>
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    About
                  </a>
                </div>
                
                <div className="py-6">
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Login
                  </a>
                  <a
                    href="#"
                    className="-mx-3 mt-4 block rounded-full border-2 border-gray-900 bg-white px-6 py-2.5 text-center text-base font-semibold leading-7 text-gray-900 hover:bg-gray-900 hover:text-white"
                  >
                    Register
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Hero Section */}
      <main className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-between py-12 lg:py-24">
          
          {/* Right Image Column (Mobile-first order: 1) */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
            <img
              src="image-hero-desktop.png"
              alt="A person working remotely on a laptop with abstract shapes around them"
              className="max-w-full h-auto lg:h-[450px] object-cover rounded-3xl"
              // Fallback for image if it's not a direct file upload
              onError={(e) => { e.target.src = "https://placehold.co/400x450/cccccc/333333?text=Hero+Image" }}
            />
          </div>

          {/* Left Content Column (Mobile-first order: 2) */}
          <div className="w-full lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0 order-2 lg:order-1">
            <h1 className="text-4xl lg:text-7xl font-bold text-gray-900 mb-6 lg:mb-10 leading-tight">
              Make remote work
            </h1>
            <p className="text-gray-500 text-base lg:text-lg mb-8 lg:mb-12 max-w-lg mx-auto lg:mx-0">
              Get your team in sync, no matter your location. Streamline processes,
              create team rituals, and watch productivity soar.
            </p>
            <a
              href="#"
              className="inline-block bg-gray-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-gray-700 transition-colors duration-200"
            >
              Learn more
            </a>
          </div>

        </div>

        {/* Client Logos Section */}
        <div className="flex flex-wrap items-center justify-around gap-y-4 py-8">
          {clientLogos.map((logo) => (
            <img key={logo.name} src={logo.src} alt={`${logo.name} logo`} className="h-5" />
          ))}
        </div>
      </main>
    </div>
  );
}
