import React, { useState, useEffect } from "react";
import Cards from "../common/Cards";

const Homepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Summer Collection 2025",
      subtitle: "Discover the latest trends",
      description: "Refresh your wardrobe with our exclusive summer styles",
      bgGradient: "from-orange-400 via-pink-500 to-purple-600",
      cta: "Shop Now",
    },
    {
      title: "Tech Essentials",
      subtitle: "Innovation meets style",
      description: "Upgrade your lifestyle with cutting-edge technology",
      bgGradient: "from-blue-500 via-cyan-500 to-teal-500",
      cta: "Explore",
    },
    {
      title: "Home & Living",
      subtitle: "Transform your space",
      description: "Curated pieces for a beautiful home",
      bgGradient: "from-emerald-400 via-green-500 to-lime-500",
      cta: "Discover",
    },
  ];

  // Auto slide every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Carousel */}
      <div className="relative w-full h-[550px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgGradient}`}></div>

            <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-4">{slide.title}</h1>
              <p className="text-xl md:text-2xl text-white/90 mb-3">{slide.subtitle}</p>
              <p className="text-base md:text-lg text-white/80 max-w-2xl mb-6">{slide.description}</p>
              <button className="px-8 py-3 bg-white text-gray-800 rounded-full font-semibold hover:bg-gray-200 transition duration-300">
                {slide.cta} →
              </button>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white text-3xl rounded-full w-12 h-12 flex items-center justify-center transition"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white text-3xl rounded-full w-12 h-12 flex items-center justify-center transition"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`rounded-full transition-all ${
                index === currentSlide ? "w-10 h-3 bg-white" : "w-3 h-3 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white border-y border-gray-200 dark:bg-gray-900 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
            { icon: "💳", title: "Secure Payment", desc: "100% protected" },
            { icon: "🔄", title: "Easy Returns", desc: "30 day guarantee" },
            { icon: "⭐", title: "24/7 Support", desc: "Always here for you" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 justify-center md:justify-start">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-4">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of premium products
          </p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 mx-auto mt-6 rounded-full"></div>
        </div>
        <Cards />
      </div>

      {/* Why Choose Us Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-20 px-8 mt-16 text-center text-white">
        <h3 className="text-4xl font-bold mb-6">Why Shop With Us?</h3>
        <p className="text-lg mb-12 text-white/90">
          Experience shopping like never before with unbeatable benefits
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: "🎯", title: "Quality Guaranteed", desc: "Premium products with great durability" },
            { icon: "⚡", title: "Fast Delivery", desc: "Get your orders in record time" },
            { icon: "💎", title: "Best Prices", desc: "Amazing deals all year long" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/10 rounded-xl p-8 hover:bg-white/20 transition duration-300"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h4 className="text-2xl font-semibold mb-2">{item.title}</h4>
              <p className="text-white/80">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 inline-flex items-center gap-3 bg-white/20 px-8 py-4 rounded-full">
          <span className="text-2xl">🏆</span>
          <p className="text-lg font-semibold">
            Trusted by over 10,000+ happy customers
          </p>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
