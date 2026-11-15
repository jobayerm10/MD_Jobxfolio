import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Branding & Marketing",
    description:
      "Branding that builds trust and drives loyalty through clear visuals and messaging, into an unforgettable online experience.",
    items: [
      "Brand Strategy and Messaging",
      "Logo Design",
      "Visual Identity",
      "Brand Guidelines & Frameworks",
      "Marketing materials",
      "Motion Design",
    ],
  },
  {
    number: "02",
    title: "Website Design",
    description:
      "Not just about aesthetics, but about developing logical, scalable design systems that are precisely tailored to the web and app application.",
    items: [
      "Landing Pages",
      "Corporate Websites",
      "Blogs",
      "E-commerce",
      "Complex Websites",
    ],
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "User-focused app design that maximizes usability and encourages retention.",
    items: [
      "Framer, Webflow, or WordPress Builds",
      "CMS Integration",
      "SEO Optimization",
      "Site Migrations",
    ],
  },
  {
    number: "04",
    title: "Application Design",
    description:
      "User-focused app design that maximizes usability and encourages retention.",
    items: [
      "Mobile Apps",
      "Desktop Apps",
      "Complex Systems",
      "Design Systems Optimization",
    ],
  },
];

/* ── Infinite marquee ── */
function AutoMarquee() {
  const text = "Design • Development • AI • Digital Experiences • ";
  const items = Array(6).fill(text);

  return (
    <div className="w-full overflow-hidden border-t border-border py-4 shrink-0">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {items.map((t, i) => (
              <span
                key={`${half}-${i}`}
                className="text-muted/60 font-mono text-xs tracking-widest uppercase mr-4 shrink-0"
              >
                {t}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Single slide ── */
function ServiceContent({ service }) {
  return (
    <div className="w-full max-w-2xl">
      {/* Mobile: large number */}
      <div className="md:hidden mb-8">
        <span
          className="text-[clamp(6rem,18vw,10rem)] font-black leading-none select-none"
          style={{
            WebkitTextStroke: "1.5px rgba(255,255,255,0.2)",
            color: "transparent",
          }}
        >
          {service.number}
        </span>
      </div>

      <h3 className="text-[clamp(2rem,5vw,3.8rem)] font-bold leading-tight tracking-tight mb-4">
        {service.title}
      </h3>

      <p className="text-muted text-sm leading-relaxed mb-10 max-w-lg">
        {service.description}
      </p>

      <div className="border-t border-border">
        {service.items.map((item, i) => (
          <div
            key={item}
            className="flex items-center justify-between py-5 border-b border-border group"
          >
            <span className="text-white text-sm md:text-base font-medium tracking-wide group-hover:pl-2 transition-all duration-300">
              {item}
            </span>
            <span className="text-muted text-xs font-mono shrink-0 ml-4">
              0{i + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Slider arrows ── */
function SliderButton({ direction, onClick, disabled }) {
  const isLeft = direction === "left";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={isLeft ? "Previous service" : "Next service"}
      className="group flex items-center gap-2 text-muted hover:text-white transition-colors duration-300 disabled:opacity-30 disabled:pointer-events-none"
    >
      {isLeft && (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      )}
      <span className="font-mono text-sm tracking-widest">
        {isLeft ? "Prev" : "Next"}
      </span>
      {!isLeft && (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      )}
    </button>
  );
}

/* ── Main section ── */
export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const total = services.length;

  const goTo = useCallback(
    (index) => {
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(index);
    },
    [activeIndex],
  );

  const prev = () => activeIndex > 0 && goTo(activeIndex - 1);
  const next = () => activeIndex < total - 1 && goTo(activeIndex + 1);

  const service = services[activeIndex];

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section id="about" className="sticky top-0 h-screen bg-dark z-5">
      {/* Section Label */}
      <div className="absolute top-0 left-0 right-0 px-6 md:px-12 py-6 z-20 pointer-events-none">
        <span className="text-[#B5E550] font-mono text-sm tracking-widest">
          // Services
        </span>
      </div>

      <div className="flex h-[calc(100%-3rem)]">
        {/* ── Left: Big number ── */}
        <div className="w-[40%] lg:w-[35%] relative hidden md:flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={service.number}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(8rem,20vw,16rem)] font-black leading-none select-none block"
              style={{
                WebkitTextStroke: "1.5px rgba(255,255,255,0.2)",
                color: "transparent",
              }}
            >
              {service.number}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* ── Right: Slider content ── */}
        <div className="w-full md:w-[60%] lg:w-[65%] h-full flex flex-col justify-center px-6 md:px-12 lg:px-14 relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={service.number}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex items-center"
            >
              <ServiceContent service={service} />
            </motion.div>
          </AnimatePresence>

          {/* ── Controls: dots + arrows ── */}
          <div className="flex items-center justify-between py-6 border-t border-border">
            <div className="flex items-center gap-3">
              {services.map((s, i) => (
                <button
                  key={s.number}
                  onClick={() => goTo(i)}
                  aria-label={`Go to service ${s.number}`}
                  className={`h-1 transition-all duration-300 ${
                    i === activeIndex ? "w-8 bg-white" : "w-4 bg-border hover:bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-6">
              <SliderButton direction="left" onClick={prev} disabled={activeIndex === 0} />
              <span className="font-mono text-sm text-muted">
                <span className="text-white">{service.number}</span> / {total.toString().padStart(2, "0")}
              </span>
              <SliderButton direction="right" onClick={next} disabled={activeIndex === total - 1} />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width marquee */}
      <AutoMarquee />
    </section>
  );
}
