"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaTelegram,
  FaX
} from "react-icons/fa6";
import { MessageCircle, X } from "lucide-react";

const links = [
  {
    icon: <FaWhatsapp className="text-xl" />,
    name: "WhatsApp",
    url: "https://wa.me/message/NLULIYY4RMBEF1",
    color: "from-green-500 to-green-600",
    hoverColor: "hover:from-green-600 hover:to-green-700",
    bgColor: "bg-green-500",
  },
  {
    icon: <FaFacebook className="text-xl" />,
    name: "Facebook",
    url: "https://www.facebook.com/share/1Fuasyx2zR/",
    color: "from-blue-700 to-blue-800",
    hoverColor: "hover:from-blue-800 hover:to-blue-900",
    bgColor: "bg-blue-600",
  },
  {
    icon: <FaX className="text-xl" />,
    name: "Twitter",
    url: "https://x.com/SDLANGUAGE3",
    color: "from-gray-800 to-gray-900",
    hoverColor: "hover:from-gray-900 hover:to-black",
    bgColor: "bg-gray-800",
  },
  {
    icon: <FaInstagram className="text-xl" />,
    name: "Instagram",
    url: "https://www.instagram.com/sd_languagenexus",
    color: "from-pink-500 to-purple-600",
    hoverColor: "hover:from-pink-600 hover:to-purple-700",
    bgColor: "bg-gradient-to-r from-pink-500 to-purple-600",
  },
  {
    icon: <FaLinkedin className="text-xl" />,
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/sd-language-nexus/",
    color: "from-blue-700 to-blue-800",
    hoverColor: "hover:from-blue-800 hover:to-blue-900",
    bgColor: "bg-blue-700",
  },
  {
    icon: <FaTelegram className="text-xl" />,
    name: "Telegram",
    url: "https://t.me/sdlanguagenexus",
    color: "from-green-500 to-green-600",
    hoverColor: "hover:from-green-600 hover:to-green-700",
    bgColor: "bg-blue-500",
  },
];

export default function SocialSidebar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkScreenSize = () => {
      setIsMobile(typeof window !== "undefined" ? window.innerWidth < 768 : false);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Mobile Floating Button */}
      {isMobile && (
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed right-4 bottom-4 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-primary/80 shadow-2xl border-2 border-white/20 backdrop-blur-sm flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isOpen ? "close" : "share"}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.2 }}
            >
              {isOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <MessageCircle className="h-6 w-6 text-white" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            className="fixed right-4 bottom-20 z-50 flex flex-col gap-1"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
          >
            {links.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  flex items-center justify-center w-14 h-14 rounded-full
                  bg-gradient-to-r ${link.color} ${link.hoverColor}
                  text-white shadow-xl border border-white/20
                  transition-all duration-300
                `}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                initial={{ scale: 0, opacity: 0, y: 20 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 300
                  }
                }}
                exit={{
                  scale: 0,
                  opacity: 0,
                  y: 20,
                  transition: {
                    delay: (links.length - index) * 0.05
                  }
                }}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      {!isMobile && (
        <motion.div
          className="fixed left-0 top-1/2 -translate-y-1/2 z-50"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <div className="flex flex-col gap-0.5 p-0.5 rounded-r-xl">
            {links.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`
                  group relative flex items-center py-1 rounded-r-lg
                  overflow-hidden transition-all duration-300
                  hover:text-white
                  ${hoveredIndex === index ? 'scale-105 shadow-xl' : ''}
                `}
                style={{
                  background: hoveredIndex === index
                    ? 'transparent'
                    : 'linear-gradient(90deg, rgba(243,244,246,0.95) 0%, rgba(229,231,235,0.95) 100%)',
                }}
                animate={{
                  width: hoveredIndex === index ? 160 : 52,
                  backgroundColor: hoveredIndex === index
                    ? 'rgba(255, 255, 255, 0.15)'
                    : 'transparent',
                  borderColor: hoveredIndex === index
                    ? 'rgba(255, 255, 255, 0.3)'
                    : 'transparent',
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                initial={false}
              >
                {/* Animated gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 rounded-r-lg`}
                  style={{
                    background: `linear-gradient(90deg, 
                      ${link.color.includes('green') ? '#10b981, #059669' : ''}
                      ${link.color.includes('blue-6') ? '#2563eb, #1d4ed8' : ''}
                      ${link.color.includes('gray') ? '#1f2937, #111827' : ''}
                      ${link.color.includes('pink') ? '#ec4899, #9333ea' : ''}
                      ${link.color.includes('blue-7') ? '#1d4ed8, #1e40af' : ''}
                      ${link.color.includes('blue-5') ? '#3b82f6, #2563eb' : ''}
                    )`,
                    backgroundSize: '200% 100%',
                    backgroundPosition: hoveredIndex === index ? '100% 0' : '0% 0',
                  }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    scale: hoveredIndex === index ? 1 : 0.9,
                    backgroundPosition: hoveredIndex === index ? ['0% 0', '100% 0', '0% 0'] : '0% 0',
                  }}
                  transition={{
                    opacity: { duration: 0.2 },
                    scale: { duration: 0.2 },
                    backgroundPosition: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }
                  }}
                />

                {/* Shimmer Effect for Light Theme */}
                <motion.div
                  className="absolute inset-0 rounded-r-lg"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{
                    backgroundPosition: hoveredIndex === index ? ['0% 0', '200% 0'] : '0% 0',
                    opacity: hoveredIndex === index ? [0.5, 1, 0.5] : 0,
                  }}
                  transition={{
                    backgroundPosition: {
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    opacity: {
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  }}
                />

                {/* Pulsing glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-r-lg blur-md"
                  style={{
                    background: `radial-gradient(circle at center, 
                      ${link.color.includes('green') ? 'rgba(16, 185, 129, 0.3)' : ''}
                      ${link.color.includes('blue-6') ? 'rgba(37, 99, 235, 0.3)' : ''}
                      ${link.color.includes('gray') ? 'rgba(31, 41, 55, 0.3)' : ''}
                      ${link.color.includes('pink') ? 'rgba(236, 72, 153, 0.3)' : ''}
                      ${link.color.includes('blue-7') ? 'rgba(29, 78, 216, 0.3)' : ''}
                      ${link.color.includes('blue-5') ? 'rgba(59, 130, 246, 0.3)' : ''}
                      , transparent)`,
                  }}
                  animate={{
                    opacity: hoveredIndex === index ? [0.3, 0.6, 0.3] : 0,
                    scale: hoveredIndex === index ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Icon */}
                <div className="flex-shrink-0 w-12 flex items-center justify-center relative z-10">
                  <motion.div
                    className={`
                      p-1.5 rounded-md transition-all duration-300
                      ${hoveredIndex === index ? 'text-white bg-transparent scale-110' : link.bgColor + ' text-white scale-100'}
                    `}
                    animate={{
                      scale: hoveredIndex === index ? 1.2 : 1.1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {link.icon}
                  </motion.div>
                </div>

                {/* Text */}
                <motion.span
                  className="text-sm font-semibold whitespace-nowrap relative z-10 pr-3"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    x: hoveredIndex === index ? 0 : -8,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {link.name}
                </motion.span>

                {/* Hover Arrow */}
                <motion.div
                  className="absolute right-2 opacity-0"
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    x: hoveredIndex === index ? 0 : -4,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    animate={{ x: [0, 2, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-white text-sm"
                  >
                    →
                  </motion.div>
                </motion.div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}

      {/* Backdrop for mobile */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </>
  );
}