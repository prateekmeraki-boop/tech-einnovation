import { EtherealBeamsBackground } from "@/components/ui/ethereal-beams-hero";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [styleIndex, setStyleIndex] = useState(0);

  const innovativeStyles = [
    {
      fontFamily: "Georgia, serif",
      fontSize: "inherit",
      fontWeight: 700,
      fontStyle: "italic",
      color: "#FF6B6B", // Red
      textTransform: "none",
    },
    {
      fontFamily: "Courier New, monospace",
      fontSize: "inherit",
      fontWeight: 900,
      fontStyle: "normal",
      color: "#4ECDC4", // Teal
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
    {
      fontFamily: "Trebuchet MS, sans-serif",
      fontSize: "inherit",
      fontWeight: 600,
      fontStyle: "normal",
      color: "#FFD93D", // Golden Yellow
      textTransform: "uppercase",
      letterSpacing: "0.02em",
    },
    {
      fontFamily: "Garamond, serif",
      fontSize: "1.1em",
      fontWeight: 700,
      fontStyle: "italic",
      color: "#A8E6CF", // Mint Green
      textTransform: "capitalize",
    },
    {
      fontFamily: "Impact, sans-serif",
      fontSize: "0.95em",
      fontWeight: 900,
      fontStyle: "normal",
      color: "#FF8B94", // Pink
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },
    {
      fontFamily: "Palatino, serif",
      fontSize: "inherit",
      fontWeight: 600,
      fontStyle: "italic",
      color: "#74B9FF", // Bright Blue
      textTransform: "none",
    },
    {
      fontFamily: "Verdana, sans-serif",
      fontSize: "inherit",
      fontWeight: 700,
      fontStyle: "normal",
      color: "#FFA07A", // Light Salmon
      textTransform: "uppercase",
      letterSpacing: "0.03em",
    },
    {
      fontFamily: "Comic Sans MS, cursive",
      fontSize: "1.05em",
      fontWeight: 700,
      fontStyle: "normal",
      color: "#DDA15E", // Tan
      textTransform: "capitalize",
    },
    {
      fontFamily: "Consolas, monospace",
      fontSize: "inherit",
      fontWeight: 600,
      fontStyle: "normal",
      color: "#BC6C25", // Brown
      textTransform: "uppercase",
      letterSpacing: "0.04em",
    },
    {
      fontFamily: "Georgia, serif",
      fontSize: "1.08em",
      fontWeight: 900,
      fontStyle: "italic",
      color: "#7209B7", // Purple
      textTransform: "none",
    },
    {
      fontFamily: "Arial, sans-serif",
      fontSize: "inherit",
      fontWeight: 700,
      fontStyle: "normal",
      color: "#F72585", // Hot Pink
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    {
      fontFamily: "Times New Roman, serif",
      fontSize: "1.02em",
      fontWeight: 700,
      fontStyle: "italic",
      color: "#00D9FF", // Cyan
      textTransform: "none",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStyleIndex((prev) => (prev + 1) % innovativeStyles.length);
    }, 3500); // 3.5 seconds per style - enough time to read

    return () => clearInterval(interval);
  }, []);

  const currentStyle = innovativeStyles[styleIndex];

  const services = [
    {
      title: "Cloud Services",
      description: "Reliable cloud solutions for your business needs.",
    },
    {
      title: "AI Solutions",
      description: "Transforming ideas into intelligent solutions.",
    },
    {
      title: "Industrial Training",
      description: "Empowering businesses with AI and ML.",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black pt-12"
    >
      <style>{`
        @keyframes fadeInOut {
          0%, 100% { opacity: 1; }
          45%, 55% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-style-change {
          animation: fadeInOut 3.5s ease-in-out infinite;
        }
      `}</style>

      <EtherealBeamsBackground />

      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <div className="mb-8 inline-flex items-center rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 text-sm text-white/90">
              <span className="mr-2">✨</span>
              Trusted by industry leaders
            </div>

            {/* Single blurred background container for headline and subheadline */}
            <div className="relative inline-block rounded-lg backdrop-blur-xl bg-white/10 border border-white/20 px-6 py-8 mb-6">
              <h1 className="text-5xl font-black tracking-tighter text-white sm:text-6xl lg:text-8xl leading-tight mb-6">
                <span
                  className="animate-style-change inline-block"
                  style={currentStyle}
                >
                  Innovative
                </span>{" "}
                <span className="text-white">Tech Solutions for Your Business</span>
              </h1>

              <p className="text-lg leading-8 text-white/90 sm:text-xl lg:text-2xl">
                Transform your ideas into reality with our cutting-edge platform. Designed for industry leaders, built for performance, crafted for excellence.
              </p>
            </div>

            <div className="mb-16">
              <button
                className="group relative overflow-hidden rounded-full inline-flex items-center justify-center font-medium transition-all px-8 py-3 text-lg backdrop-blur-xl border text-white/90 hover:text-white"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderColor: "rgba(255, 255, 255, 0.2)",
                }}
              >
                <span className="relative z-10 flex items-center font-semibold">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
                <div className="absolute inset-0 -top-2 -bottom-2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 max-w-4xl mx-auto">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="rounded-lg p-8 backdrop-blur-xl border transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                    e.currentTarget.style.borderColor = "rgba(165, 208, 168, 0.4)";
                    e.currentTarget.style.boxShadow = "0 0 30px rgba(165, 208, 168, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-a5d0a8 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-200 text-lg group-hover:text-gray-100 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
