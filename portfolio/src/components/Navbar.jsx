import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

function MagneticButton({ children, className = "", ...props }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    setPosition({ x: (clientX - centerX) * 0.15, y: (clientY - centerY) * 0.15 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.a>
  );
}

function BrandMarquee({ isOpen }) {
  const text = "Design • Development • AI • Digital Experiences • ";
  const items = Array(4).fill(text);

  return (
    <div className="w-32 sm:w-40 md:w-48 lg:w-56 overflow-hidden shrink-0 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        className="flex whitespace-nowrap w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {items.map((t, i) => (
              <span
                key={`${half}-${i}`}
                className={`font-mono text-[10px] lg:text-[11px] tracking-widest uppercase mr-3 shrink-0 ${
                  isOpen ? "text-white/70" : "text-black/98"
                } md:text-black/98`}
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

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(false);
    } else {
      setVisible(true);
    }
  });

  const navLinks = [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 left-0 right-0 z-50"
          >
        <div className="max-w-full mx-auto px-3 md:px-12 flex items-center justify-between h-18">
          {/* Left: Brand */}
          <div className="flex items-center gap-2.5 md:gap-3">
            <span
              className={`inline-flex items-center shrink-0 ${
                isOpen ? "text-white" : "text-black/80"
              } md:text-black/80`}
            >
              <svg
                viewBox="0 0 210 214"
                fill="currentColor"
                aria-hidden="true"
                className="h-8 w-8 sm:h-7 sm:w-7 lg:h-10 lg:w-10"
              >
                <path d="M87 0 H113 Q117 0 117 4 V79 L82.5 138 V4 Q82.5 0 87 0 Z" />
                <path d="M134 62 L95.5 129 L122 210 Q123 213 126 213 H128 Q131 213 132 210 L175.5 72 V208 Q175.5 212 179.5 212 H205 Q209 212 209 208 V41 Q209 37 205 37 H162 Q158.5 37 157.5 40.5 L126 138 L118 111 V100 Z" />
                <path d="M4 100 H30 Q34 100 34 104 V132 Q34 146 48 146 H68 Q77 146 81.5 139 L42 207 L55 175 H39 C15 175 0 163 0 138 V104 Q0 100 4 100 Z" />
                <path d="M79.5 156 L48.5 209 Q47 212 50 212 H75.5 Q79.5 212 79.5 208 Z" />
              </svg>
              <span className="sr-only">JM</span>
            </span>
            <BrandMarquee isOpen={isOpen} />
          </div>

          {/* Center/Right: Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <MagneticButton
                key={link.label}
                href={link.href}
                className="text-md font-semibold tracking-wider text-black/70 hover:text-black transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full" />
              </MagneticButton>
            ))}
            <motion.a
              target="_blank"
              rel="noopener noreferrer"
              href="mailto:jobayermahmud976@gmail.com"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative hidden lg:inline-flex items-center justify-center overflow-hidden border-3 border-accent bg-accent rounded-xl px-6 py-3 cursor-pointer group"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{
                  duration: 0.4,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="absolute inset-0 bg-[#B5E550] origin-left"
              />
              <motion.span
                animate={{
                  y: isHovered ? -30 : 0,
                  opacity: isHovered ? 0 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="relative z-10 text-white text-sm tracking-widest"
              >
                @jobayer
              </motion.span>
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{
                  y: isHovered ? 0 : 30,
                  opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="absolute z-10 text-black text-sm tracking-widest font-medium"
              >
                @jobayer
              </motion.span>
            </motion.a>
          </div>

          {/* Mobile Burger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-px bg-black"
            />
            <motion.span
              animate={
                isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
              }
              className="block w-6 h-px bg-black origin-center"
            />
          </button>
        </div>
      </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 left-0 right-0 z-40 h-56 bg-black/95 backdrop-blur-lg px-3 pt-20 flex flex-col items-start gap-6 md:hidden"
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="absolute top-7 right-4 p-2 text-white"
            >
              <span className="block w-5 h-px bg-white rotate-45 translate-y-px" />
              <span className="block w-5 h-px bg-white -rotate-45" />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-white tracking-wide hover:text-muted transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
