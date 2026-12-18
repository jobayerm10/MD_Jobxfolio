import { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import toydriveImage from "../assets/projects/toydrive.png";

const projects = [
  {
    year: "2026",
    title: "TOYDRIVE",
    description:
      "TOYDRIVE is a modern, premium e-commerce website concept designed for toy car enthusiasts, collectors, and kids. The platform focuses on showcasing die-cast model cars through a visually engaging shopping experience, combining automotive aesthetics with a clean, sophisticated interface",
    tags: ["Landing Page", "Mobile App", "Redesign"],
    image: toydriveImage,
    link: "https://toy-drive-psi.vercel.app/",
  },
  {
    year: "2024",
    title: "Sprey Zest",
    description:
      "Complete website design and brand identity for a beverage company, focusing on vibrant visual storytelling and conversion-driven layouts. We brought energy and freshness to every pixel, ensuring the brand resonates with its audience.",
    tags: ["Website Design", "Branding"],
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop",
    link: "https://toy-drive-psi.vercel.app/",
  },
  {
    year: "2020",
    title: "Super Pro",
    description:
      "Cross-platform desktop and mobile application design for a productivity tool, emphasizing intuitive workflows and clean interfaces. Built for power users who demand efficiency without sacrificing aesthetics.",
    tags: ["Desktop App", "Mobile App"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=800&fit=crop",
    link: "https://toy-drive-psi.vercel.app/",
  },
  {
    year: "2024",
    title: "Architech Buildings",
    description:
      "End-to-end mobile app, branding, and website design for a construction tech startup, delivering a cohesive premium brand experience that bridges the gap between innovation and trust.",
    tags: ["Mobile App", "Branding", "Website Design"],
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&h=800&fit=crop",
    link: "https://toy-drive-psi.vercel.app/",
  },
];

/* ── Custom "View" cursor on image hover ── */
function CustomCursor({ containerRef }) {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [visible, setVisible] = useState(false);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleMove = (e) => {
      const rect = container.getBoundingClientRect();
      cursorX.set(e.clientX - rect.left);
      cursorY.set(e.clientY - rect.top);
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", handleLeave);
    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
    };
  }, [containerRef, cursorX, cursorY]);

  return (
    <motion.div
      className="pointer-events-none absolute z-50 hidden md:flex items-center justify-center"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        animate={{ scale: visible ? 1 : 0, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="w-20 h-20 rounded-full bg-orange flex items-center justify-center"
      >
        <span className="text-white text-xs font-semibold tracking-wider">
          View
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ── Single project slide ── */
function ProjectContent({ project }) {
  const imageRef = useRef(null);

  return (
    <div className="w-full h-full flex flex-col md:flex-row items-stretch gap-6 md:gap-6 px-6 md:px-10 lg:px-16 py-20 md:py-14">
      {/* Left — Image */}
      <motion.a
        ref={imageRef}
        href={project.link || undefined}
        target={project.link ? "_blank" : undefined}
        rel={project.link ? "noopener noreferrer" : undefined}
        aria-label={`Visit ${project.title} project website`}
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        className={`relative w-full md:w-[58%] h-[38vh] md:h-full overflow-hidden rounded-2xl group ${project.link ? "cursor-pointer" : ""}`}
      >
        <CustomCursor containerRef={imageRef} />
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-contain"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
      </motion.a>

      {/* Right — Content panel */}
      <div className="w-full md:w-[42%] bg-surface rounded-2xl flex flex-col justify-between px-6 md:px-8 py-8 md:py-10">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-white font-mono text-sm mb-4 block font-semibold"
          >
            ({project.year})
          </motion.span>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight tracking-tight mb-6"
          >
            {project.title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="text-muted text-sm leading-relaxed max-w-lg"
          >
            {project.description}
          </motion.p>
        </div>

        {/* Tags list at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="flex flex-col gap-0 mt-8"
        >
          {project.tags.map((tag) => (
            <div
              key={tag}
              className="flex items-center justify-between py-3 border-b border-border"
            >
              <span className="text-muted text-sm font-medium tracking-wide">
                {tag}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ── Slider controls ── */
function SliderButton({ direction, onClick, disabled }) {
  const isLeft = direction === "left";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={isLeft ? "Previous project" : "Next project"}
      className="group flex items-center gap-2 text-muted hover:text-white transition-colors duration-300 disabled:opacity-30 disabled:pointer-events-none"
    >
      {isLeft && (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
      )}
      <span className="font-mono text-sm tracking-widest">
        {isLeft ? "Prev" : "Next"}
      </span>
      {!isLeft && (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
      )}
    </button>
  );
}

/* ── Main section ── */
export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const total = projects.length;

  const goTo = useCallback(
    (index) => {
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(index);
    },
    [activeIndex],
  );

  const prev = () => activeIndex > 0 && goTo(activeIndex - 1);
  const next = () => activeIndex < total - 1 && goTo(activeIndex + 1);

  const project = projects[activeIndex];

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  return (
    <section
      id="projects"
      className="sticky top-0 h-screen bg-dark z-5 overflow-hidden"
    >
      {/* Section Label */}
      <div className="absolute top-0 left-0 right-0 px-6 md:px-12 py-6 z-30 pointer-events-none">
        <span className="text-[#B5E550] font-mono text-sm tracking-widest">
          // Projects
        </span>
      </div>

      {/* Slider */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={project.title}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="h-full"
        >
          <ProjectContent project={project} />
        </motion.div>
      </AnimatePresence>

      {/* Bottom controls: counter + dots + arrows */}
      <div className="absolute bottom-4 left-0 right-0 px-6 md:px-12 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3 font-mono text-sm">
          <motion.span
            key={activeIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            {String(activeIndex + 1).padStart(2, "0")}
          </motion.span>
          <span className="text-muted">/</span>
          <span className="text-muted">{String(total).padStart(2, "0")}</span>
        </div>

        <div className="flex items-center gap-3">
          {projects.map((p, i) => (
            <button
              key={p.title}
              onClick={() => goTo(i)}
              aria-label={`Go to project ${p.title}`}
              className={`h-1 transition-all duration-300 ${
                i === activeIndex
                  ? "w-8 bg-white"
                  : "w-4 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-6">
          <SliderButton
            direction="left"
            onClick={prev}
            disabled={activeIndex === 0}
          />
          <SliderButton
            direction="right"
            onClick={next}
            disabled={activeIndex === total - 1}
          />
        </div>
      </div>
    </section>
  );
}
