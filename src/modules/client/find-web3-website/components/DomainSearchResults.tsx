"use client";

const DomainSearchResults = () => {
    return (
        <section className="relative w-screen overflow-hidden flex items-center min-h-[350px] sm:min-h-[450px] md:min-h-[600px] lg:min-h-0">
            {/* ========================================
          BACKGROUND IMAGE SECTION - REPEATING
          ======================================== */}
            {/* Desktop: Repeating background */}
            <div
                className="absolute inset-0 -z-10 hidden lg:block bg-repeat-y bg-[length:100%_auto] bg-top"
                style={{ backgroundImage: "url('/image/home/Web3IntroSection.png')" }}
            />
            {/* Mobile: Solid color background */}
            <div className="absolute inset-0 -z-10 lg:hidden bg-[#0a0f2c]" />

            {/* ========================================
          MAIN CONTENT SECTION
          ======================================== */}



            {/* ========================================
          STYLES SECTION
          ======================================== */}
            <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        /* Gentle performance optimizations for animations */
        .motion-element {
          will-change: transform, opacity;
          transform: translateZ(0);
          backface-visibility: hidden;
        }
        
        /* Subtle GPU acceleration for smoother animations */
        .motion-element * {
          transform: translateZ(0);
          backface-visibility: hidden;
        }
        
        /* Smooth scrolling with momentum */
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 80px;
        }
        
        /* Optimized image rendering */
        .motion-element img {
          image-rendering: optimizeQuality;
        }
        
        /* Reduce motion for users who prefer it */
        @media (prefers-reduced-motion: reduce) {
          .motion-element {
            animation: none !important;
            transition: none !important;
            filter: none !important;
          }
          
          .motion-element * {
            animation: none !important;
            transition: none !important;
            filter: none !important;
          }
        }
      `}</style>
        </section>
    );
};

export default DomainSearchResults;