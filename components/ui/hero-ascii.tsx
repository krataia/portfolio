import { clientEntry, type Handle } from 'remix/ui'

import { Terminal } from './terminal.tsx'

export const HeroAscii = clientEntry(
  import.meta.url,
  function HeroAscii(handle: Handle) {
    let styleElement: HTMLStyleElement | null = null

    if (typeof document !== 'undefined') {
      styleElement = document.createElement('style')
      styleElement.textContent = `
        .dither-pattern {
          background-image: 
            repeating-linear-gradient(0deg, transparent 0px, transparent 1px, white 1px, white 2px),
            repeating-linear-gradient(90deg, transparent 0px, transparent 1px, white 1px, white 2px);
          background-size: 3px 3px;
        }
        
        .stars-bg {
          background-image: 
            radial-gradient(1px 1px at 20% 30%, white, transparent),
            radial-gradient(1px 1px at 60% 70%, white, transparent),
            radial-gradient(1px 1px at 50% 50%, white, transparent),
            radial-gradient(1px 1px at 80% 10%, white, transparent),
            radial-gradient(1px 1px at 90% 60%, white, transparent),
            radial-gradient(1px 1px at 33% 80%, white, transparent),
            radial-gradient(1px 1px at 15% 60%, white, transparent),
            radial-gradient(1px 1px at 70% 40%, white, transparent);
          background-size: 200% 200%, 180% 180%, 250% 250%, 220% 220%, 190% 190%, 240% 240%, 210% 210%, 230% 230%;
          background-position: 0% 0%, 40% 40%, 60% 60%, 20% 20%, 80% 80%, 30% 30%, 70% 70%, 50% 50%;
          opacity: 0.3;
        }

        .terminal-scroll {
          scrollbar-width: none;
        }
        .terminal-scroll::-webkit-scrollbar {
          display: none;
        }
      `
      document.head.appendChild(styleElement)

      handle.signal.addEventListener('abort', () => {
        if (styleElement && document.head.contains(styleElement)) {
          document.head.removeChild(styleElement)
        }
      })
    }

    return () => (
      <main className="relative min-h-screen overflow-hidden bg-black">
        {/* Background Emblem with gradient fade */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-black via-black/80 to-transparent z-10"></div>
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black via-black/80 to-transparent z-10"></div>
          <div className="absolute top-0 left-0 bottom-0 w-1/4 bg-gradient-to-r from-black via-black/60 to-transparent z-10"></div>
          <div className="absolute top-0 right-0 bottom-0 w-1/4 bg-gradient-to-l from-black via-black/60 to-transparent z-10"></div>

          <img
            src="/Prince_of_Songkla_University_Emblem.png"
            alt=""
            aria-hidden="true"
            className="w-[500px] h-[500px] lg:w-[800px] lg:h-[800px] object-contain opacity-[0.12]"
            style={{ filter: 'brightness(1.2)' }}
          />
        </div>

        {/* Stars background for mobile */}
        <div className="absolute inset-0 w-full h-full lg:hidden stars-bg"></div>

        {/* Top Header */}
        <div className="absolute top-0 left-0 right-0 z-20 border-b border-white/20">
          <div className="container mx-auto px-4 lg:px-8 py-3 lg:py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 lg:gap-4">
              <div className="font-mono text-white text-xl lg:text-2xl font-bold tracking-widest italic transform -skew-x-12">
                KM
              </div>
              <div className="h-3 lg:h-4 w-px bg-white/40"></div>
              <span className="text-white/60 text-[8px] lg:text-[10px] font-mono">EST. 2025</span>
            </div>

            <div className="hidden lg:flex items-center gap-3 text-[10px] font-mono text-white/60">
              <span>LAT: 7.0087°</span>
              <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              <span>LONG: 100.4975°</span>
            </div>
          </div>
        </div>

        {/* Corner Frame Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-l-2 border-white/30 z-20"></div>
        <div className="absolute top-0 right-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-r-2 border-white/30 z-20"></div>
        <div
          className="absolute left-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-l-2 border-white/30 z-20"
          style={{ bottom: '5vh' }}
        ></div>
        <div
          className="absolute right-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-r-2 border-white/30 z-20"
          style={{ bottom: '5vh' }}
        ></div>

        {/* Main Content */}
        <div
          className="relative z-10 flex min-h-screen items-center pt-16 lg:pt-0"
          style={{ marginTop: '5vh' }}
        >
          <div className="container mx-auto px-6 lg:px-16">
            <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Left: Text Content */}
              <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
                {/* Section number */}
                <div className="flex items-center gap-2 mb-3 opacity-60 lg:justify-start justify-center">
                  <div className="w-8 h-px bg-white"></div>
                  <span className="text-white text-[10px] font-mono tracking-wider">001</span>
                  <div className="flex-1 h-px bg-white"></div>
                </div>

                {/* Name */}
                <div className="relative inline-block">
                  <div className="hidden lg:block absolute -left-3 top-0 bottom-0 w-1 dither-pattern opacity-40"></div>
                  <h1
                    className="text-3xl lg:text-5xl font-bold text-white mb-3 lg:mb-4 leading-tight font-mono tracking-wider"
                    style={{ letterSpacing: '0.1em' }}
                  >
                    KITTI
                    <span className="block text-white mt-1 lg:mt-2 opacity-90">PONG</span>
                  </h1>
                </div>

                {/* Dot pattern */}
                <div className="hidden lg:flex gap-1 mb-3 opacity-40">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="w-0.5 h-0.5 bg-white rounded-full"></div>
                  ))}
                </div>

                {/* Description */}
                <div className="relative mb-6">
                  <p className="text-xs lg:text-base text-gray-300 mb-2 leading-relaxed font-mono opacity-80">
                    Full-Stack Developer crafting digital experiences with code and creativity
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 mb-6 lg:justify-start justify-center">
                  <a
                    href="#projects"
                    className="relative px-5 lg:px-6 py-2 lg:py-2.5 bg-transparent text-white font-mono text-xs lg:text-sm border border-white hover:bg-white hover:text-black transition-all duration-200 group text-center no-underline"
                  >
                    <span className="hidden lg:block absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span className="hidden lg:block absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    VIEW PROJECTS
                  </a>

                  <a
                    href="#contact"
                    className="relative px-5 lg:px-6 py-2 lg:py-2.5 bg-transparent border border-white text-white font-mono text-xs lg:text-sm hover:bg-white hover:text-black transition-all duration-200 text-center no-underline"
                    style={{ borderWidth: '1px' }}
                  >
                    CONTACT
                  </a>
                </div>

                {/* Bottom notation */}
                <div className="hidden lg:flex items-center gap-2 opacity-40">
                  <span className="text-white text-[9px] font-mono"></span>
                  <div className="flex-1 h-px bg-white"></div>
                  <span className="text-white text-[9px] font-mono">DEVELOPER</span>
                </div>
              </div>

              {/* Right: Interactive Terminal */}
              <div className="flex-shrink-0 w-full lg:w-[420px] order-1 lg:order-2">
                <Terminal />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className="absolute left-0 right-0 z-20 border-t border-white/20 bg-black/40 backdrop-blur-sm"
          style={{ bottom: '5vh' }}
        >
          <div className="container mx-auto px-4 lg:px-8 py-2 lg:py-3 flex items-center justify-between">
            <div className="flex items-center gap-3 lg:gap-6 text-[8px] lg:text-[9px] font-mono text-white/50">
              <span className="hidden lg:inline">SYSTEM.ACTIVE</span>
              <span className="lg:hidden">SYS.ACT</span>
              <div className="hidden lg:flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-white/30"
                    style={{ height: `${Math.random() * 12 + 4}px` }}
                  ></div>
                ))}
              </div>
              <span>V1.0.0</span>
            </div>

            <div className="flex items-center gap-2 lg:gap-4 text-[8px] lg:text-[9px] font-mono text-white/50">
              <span className="hidden lg:inline">◐ RENDERING</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-white/60 rounded-full animate-pulse"></div>
                <div
                  className="w-1 h-1 bg-white/40 rounded-full animate-pulse"
                  style={{ animationDelay: '0.2s' }}
                ></div>
                <div
                  className="w-1 h-1 bg-white/20 rounded-full animate-pulse"
                  style={{ animationDelay: '0.4s' }}
                ></div>
              </div>
              <span className="hidden lg:inline">FRAME: ∞</span>
            </div>
          </div>
        </div>
      </main>
    )
  },
)
