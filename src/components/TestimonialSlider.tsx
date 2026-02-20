"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { HiStar } from "react-icons/hi2";

interface Testimonial {
  quote: string;
  name: string;
  location: string;
  rating: number;
  service: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Thomson Property Group made selling our family home in Burpengary an absolute breeze. Their market knowledge and genuine care set them apart from every other agent we spoke with.",
    name: "Sarah & Mark D.",
    location: "Burpengary",
    rating: 5,
    service: "Sold Property",
  },
  {
    quote:
      "We purchased our first home through Thomson and the team guided us every step of the way. They truly treat you like family, not just another transaction.",
    name: "James L.",
    location: "Caboolture",
    rating: 5,
    service: "Purchased Property",
  },
  {
    quote:
      "The off-market opportunity Thomson presented us was incredible. We got into our dream home before it even hit the open market. Could not recommend them more highly.",
    name: "Michelle & Tom R.",
    location: "Narangba",
    rating: 5,
    service: "Off-Market Purchase",
  },
  {
    quote:
      "Professional, honest, and hardworking. The team achieved a sale price well above our expectations. Their marketing strategy was second to none.",
    name: "David K.",
    location: "Morayfield",
    rating: 5,
    service: "Sold Property",
  },
  {
    quote:
      "As investors, we have dealt with many agents over the years. Thomson Property Group stands out for their transparency, communication, and results. They now manage all of our rentals.",
    name: "Linda & Chris W.",
    location: "Deception Bay",
    rating: 5,
    service: "Property Management",
  },
  {
    quote:
      "From the initial appraisal to settlement day, the experience was seamless. The team kept us informed at every stage and achieved a fantastic result in a competitive market.",
    name: "Angela P.",
    location: "North Lakes",
    rating: 5,
    service: "Sold Property",
  },
];

export default function TestimonialSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const animationRef = useRef<number | null>(null);
  const scrollSpeedRef = useRef(0.5);

  const animate = useCallback(() => {
    const container = scrollRef.current;
    if (!container || isPaused) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    container.scrollLeft += scrollSpeedRef.current;

    // Reset scroll when halfway through duplicated content
    const halfScroll = container.scrollWidth / 2;
    if (container.scrollLeft >= halfScroll) {
      container.scrollLeft = 0;
    }

    animationRef.current = requestAnimationFrame(animate);
  }, [isPaused]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  // Duplicate testimonials for seamless looping
  const allTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-16 sm:py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center">
          <span className="text-[#07BAD1] text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Real stories from real homeowners across the Moreton Bay Region.
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="flex gap-6 overflow-x-hidden px-4 sm:px-6 scrollbar-hide"
        style={{ scrollBehavior: "auto" }}
      >
        {allTestimonials.map((t, i) => (
          <motion.div
            key={`${t.name}-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
            viewport={{ once: true }}
            className="flex-shrink-0 w-[340px] sm:w-[400px]"
          >
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 h-full flex flex-col">
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <HiStar
                    key={idx}
                    className="w-5 h-5 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-600 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="mt-6 pt-5 border-t border-gray-100">
                <p className="font-semibold text-gray-900 text-sm">
                  {t.name}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-400">{t.location}</span>
                  <span className="text-xs font-medium text-[#07BAD1] bg-[#07BAD1]/10 px-2.5 py-0.5 rounded-full">
                    {t.service}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
