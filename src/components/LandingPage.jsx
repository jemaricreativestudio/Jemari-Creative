
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Document, Page, pdfjs } from "react-pdf";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiExternalLink,
  FiFileText,
  FiMessageCircle,
  FiPhone,
  FiPlay,
  FiSend,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// ==========================================
// PDF.JS WORKER
// ==========================================

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

// ==========================================
// PROJECT ASSETS
// ==========================================

const BRAND_GUIDELINES_URL = "/projects/brand-guidelines.pdf";
const WEBSITE_URL = "https://queenlycoffee.vercel.app";

const BRAND_IMAGES = [
  "/projects/branding/1.jpg",
  "/projects/branding/2.jpg",
  "/projects/branding/3.jpg",
  "/projects/branding/4.jpg",
];

const SOCIAL_POSTS = [
  "/projects/social/1.png",
  "/projects/social/2.png",
  "/projects/social/3.png",
  "/projects/social/4.png",
];

const MOTION_VIDEOS = [
  { src: "/projects/motion/2.mp4", title: "First sample" },
  { src: "/projects/motion/1.mp4", title: "Second sample" },
];

const WEBSITE_MOCKUP = "/projects/website/1.png";

const CONTACT = {
  telegram: "https://t.me/wubese24",
  whatsapp: "https://wa.me/251923394813",
  phone: "tel:+251923394813",
};

// ==========================================
// ANIMATION
// ==========================================

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const viewportSettings = {
  once: true,
  amount: 0.15,
};

// ==========================================
// PROTECTION HELPERS
// ==========================================

function useModalScrollLock(isOpen) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);
}

function usePreventSaveShortcuts(isOpen) {
  useEffect(() => {
    if (!isOpen) return;

    const preventContextMenu = (event) => {
      event.preventDefault();
    };

    const preventSaveShortcuts = (event) => {
      const key = event.key.toLowerCase();

      if (
        (event.ctrlKey || event.metaKey) &&
        ["s", "u", "p"].includes(key)
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", preventContextMenu);
    window.addEventListener("keydown", preventSaveShortcuts);

    return () => {
      document.removeEventListener("contextmenu", preventContextMenu);
      window.removeEventListener("keydown", preventSaveShortcuts);
    };
  }, [isOpen]);
}

// ==========================================
// BRAND NAME — NO LOGO ICON
// ==========================================

function BrandLogo({ light = false }) {
  return (
    <span
      className={`text-base font-bold tracking-tight sm:text-lg ${
        light ? "text-white" : "text-[#102b40]"
      }`}
    >
      Wub Portfolio
    </span>
  );
}

// ==========================================
// SECTION HEADING
// ==========================================

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      variants={fadeUp}
      viewport={viewportSettings}
      transition={{ duration: 0.5 }}
      className="mb-9 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p
          className={`mb-3 text-[10px] font-bold uppercase tracking-[0.2em] ${
            light ? "text-[#91ceff]" : "text-[#035aa1]"
          }`}
        >
          {eyebrow}
        </p>

        <h2
          className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
            light ? "text-white" : "text-[#102b40]"
          }`}
        >
          {title}
        </h2>
      </div>

      {description && (
        <p
          className={`max-w-md text-sm leading-7 ${
            light ? "text-white/65" : "text-[#587084]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

// ==========================================
// IMAGE CARD — NO CAPTION
// ==========================================

function ImageCard({ src, alt, index, onClick, portrait = false }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      onContextMenu={(event) => event.preventDefault()}
      aria-label="Open image preview"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="group w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#035aa1] focus-visible:ring-offset-4"
    >
      <div className="overflow-hidden rounded-2xl border border-[#e1edf6] bg-white p-1.5 shadow-sm transition duration-300 group-hover:shadow-lg sm:rounded-3xl sm:p-2">
        <div
          className={`relative overflow-hidden rounded-xl bg-[#edf5fc] ${
            portrait ? "aspect-[3/4]" : "aspect-square"
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            draggable="false"
            onContextMenu={(event) => event.preventDefault()}
            className="h-full w-full select-none object-contain p-1 transition-transform duration-500 group-hover:scale-[1.04]"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-[#102b40]/0 transition group-hover:bg-[#102b40]/20">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#035aa1] opacity-0 shadow-lg transition group-hover:opacity-100">
              <FiZoomIn size={19} />
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

// ==========================================
// IMAGE VIEWER — NO CAPTION OR TITLE
// ==========================================

function ImageViewer({ viewer, onClose, onNavigate }) {
  useModalScrollLock(Boolean(viewer));
  usePreventSaveShortcuts(Boolean(viewer));

  useEffect(() => {
    if (!viewer) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate(1);
      if (event.key === "ArrowLeft") onNavigate(-1);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewer, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {viewer && (
        <motion.div
          key="image-viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onContextMenu={(event) => event.preventDefault()}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061522]/95 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <FiX size={21} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate(-1);
            }}
            aria-label="Previous image"
            className="absolute left-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#035aa1] sm:left-6 sm:h-12 sm:w-12"
          >
            <FiArrowRight className="rotate-180" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${viewer.group}-${viewer.index}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              onContextMenu={(event) => event.preventDefault()}
              className="flex max-h-[88vh] max-w-[calc(100%-80px)] items-center justify-center rounded-2xl bg-white p-2 shadow-2xl sm:max-w-[calc(100%-150px)] sm:p-4"
            >
              <img
                src={viewer.images[viewer.index].src}
                alt=""
                draggable="false"
                onContextMenu={(event) => event.preventDefault()}
                className="max-h-[82vh] max-w-full select-none rounded-lg object-contain"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate(1);
            }}
            aria-label="Next image"
            className="absolute right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#035aa1] sm:right-6 sm:h-12 sm:w-12"
          >
            <FiArrowRight />
          </button>

          <div className="absolute bottom-5 left-0 right-0 text-center">
            <p className="text-[10px] text-white/50">
              {viewer.index + 1} / {viewer.images.length}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// VIDEO CARD
// ==========================================

function VideoCard({ video, index, onPlay }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      variants={fadeUp}
      viewport={viewportSettings}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:rounded-3xl sm:p-4"
    >
      <button
        type="button"
        onClick={onPlay}
        onContextMenu={(event) => event.preventDefault()}
        aria-label="Play motion design preview"
        className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-[#102b40]"
      >
        <video
          muted
          playsInline
          preload="metadata"
          controls={false}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          draggable="false"
          onContextMenu={(event) => event.preventDefault()}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-75 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
        >
          <source src={video.src} type="video/mp4" />
        </video>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-[#91ceff] group-hover:text-[#102b40]">
            <FiPlay className="ml-1" size={23} />
          </span>
        </div>
      </button>

      <div className="px-1 pt-4">
        <p className="text-sm font-bold text-white">{video.title}</p>
        <p className="mt-1 text-xs text-white/50">Motion design</p>
      </div>
    </motion.article>
  );
}

// ==========================================
// VIDEO PLAYER
// ==========================================

function VideoPlayer({ video, onClose }) {
  useModalScrollLock(Boolean(video));
  usePreventSaveShortcuts(Boolean(video));

  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          key="video-player"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onContextMenu={(event) => event.preventDefault()}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            onContextMenu={(event) => event.preventDefault()}
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#102b40]"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm font-semibold text-white">
                {video.title}
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <FiX />
              </button>
            </div>

            <div className="bg-black p-2 sm:p-4">
              <video
                key={video.src}
                autoPlay
                controls
                playsInline
                preload="metadata"
                disablePictureInPicture
                controlsList="nodownload noplaybackrate"
                draggable="false"
                onContextMenu={(event) => event.preventDefault()}
                className="max-h-[75vh] w-full rounded-lg object-contain"
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support video.
              </video>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// SECURED-STYLE BRAND GUIDELINES PDF READER
// React-PDF — NO NATIVE PDF TOOLBAR
// ==========================================

function PDFReader({ isOpen, onClose }) {
  useModalScrollLock(isOpen);
  usePreventSaveShortcuts(isOpen);

  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1);
  const [pageWidth, setPageWidth] = useState(800);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Responsive PDF page width
  useEffect(() => {
    const updateWidth = () => {
      const availableWidth = window.innerWidth - 48;
      setPageWidth(Math.min(availableWidth, 850));
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Reset reader when opened
  useEffect(() => {
    if (isOpen) {
      setNumPages(0);
      setScale(1);
      setLoading(true);
      setError(false);
    }
  }, [isOpen]);

  // Escape key closes reader
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLoadSuccess = ({ numPages: totalPages }) => {
    setNumPages(totalPages);
    setLoading(false);
    setError(false);
  };

  const handleLoadError = () => {
    setLoading(false);
    setError(true);
  };

  const zoomIn = () => {
    setScale((current) => Math.min(current + 0.15, 2));
  };

  const zoomOut = () => {
    setScale((current) => Math.max(current - 0.15, 0.6));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="pdf-reader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onContextMenu={(event) => event.preventDefault()}
          role="dialog"
          aria-modal="true"
          aria-label="Brand guidelines preview"
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#061522]/95 p-2 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={(event) => event.stopPropagation()}
            onContextMenu={(event) => event.preventDefault()}
            className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#edf5fc] shadow-2xl"
          >
            {/* READER HEADER */}

            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#102b40] px-4 py-3 text-white sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#035aa1]">
                  <FiFileText />
                </span>

                <div>
                  <p className="text-sm font-bold">
                    Read brand guidelines
                  </p>
                  <p className="text-[10px] text-white/60">
                    Document preview
                  </p>
                </div>
              </div>

              {/* ZOOM AND CLOSE — NO DOWNLOAD OR PRINT BUTTONS */}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={scale <= 0.6}
                  aria-label="Zoom out"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <FiZoomOut size={17} />
                </button>

                <span className="min-w-12 text-center text-xs font-semibold text-white/80">
                  {Math.round(scale * 100)}%
                </span>

                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={scale >= 2}
                  aria-label="Zoom in"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <FiZoomIn size={17} />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close guidelines"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>

            {/* DOCUMENT PAGES */}

            <div
              className="min-h-0 flex-1 overflow-auto bg-[#dce8f2] p-3 sm:p-6"
              onContextMenu={(event) => event.preventDefault()}
            >
              {loading && !error && (
                <div className="flex min-h-64 items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#035aa1]/20 border-t-[#035aa1]" />
                    <p className="mt-4 text-sm font-medium text-[#587084]">
                      Loading brand guidelines...
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex min-h-64 items-center justify-center">
                  <div className="text-center">
                    <FiFileText className="mx-auto text-4xl text-[#035aa1]" />
                    <p className="mt-4 font-semibold text-[#102b40]">
                      Unable to load the document
                    </p>
                    <p className="mt-2 text-sm text-[#587084]">
                      Check that the PDF exists at:
                    </p>
                    <p className="mt-1 text-xs text-[#035aa1]">
                      {BRAND_GUIDELINES_URL}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-col items-center gap-5">
                <Document
                  file={BRAND_GUIDELINES_URL}
                  onLoadSuccess={handleLoadSuccess}
                  onLoadError={handleLoadError}
                  loading={null}
                  error={null}
                  className="flex flex-col items-center gap-5"
                >
                  {Array.from(
                    { length: numPages },
                    (_, index) => (
                      <div
                        key={`page_${index + 1}`}
                        className="overflow-hidden bg-white shadow-lg"
                        onContextMenu={(event) => event.preventDefault()}
                      >
                        <Page
                          pageNumber={index + 1}
                          width={pageWidth * scale}
                          renderTextLayer={false}
                          renderAnnotationLayer={false}
                          devicePixelRatio={Math.min(
                            window.devicePixelRatio || 1,
                            2
                          )}
                          loading={
                            <div className="flex h-96 w-full items-center justify-center bg-white">
                              <span className="text-sm text-slate-400">
                                Loading page...
                              </span>
                            </div>
                          }
                        />
                      </div>
                    )
                  )}
                </Document>
              </div>
            </div>

            {/* SIMPLE FOOTER */}

            <div className="bg-white px-4 py-3 text-center text-[10px] text-[#587084]">
              {numPages > 0
                ? `${numPages} ${numPages === 1 ? "page" : "pages"} · `
                : ""}
              Wubete Gobeze · Brand Guidelines
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// MAIN LANDING PAGE
// ==========================================

export default function LandingPage() {
  const [imageViewer, setImageViewer] = useState(null);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const brandGallery = BRAND_IMAGES.map((src, index) => ({
    src,
    alt: `Brand identity design ${index + 1}`,
  }));

  const socialGallery = SOCIAL_POSTS.map((src, index) => ({
    src,
    alt: `Social media design ${index + 1}`,
  }));

  const openGallery = (images, index, group) => {
    setImageViewer({ images, index, group });
  };

  const navigateImage = (direction) => {
    setImageViewer((current) => {
      if (!current) return null;

      const length = current.images.length;

      return {
        ...current,
        index: (current.index + direction + length) % length,
      };
    });
  };

  const closeImageViewer = () => setImageViewer(null);
  const closePDF = () => setPdfOpen(false);
  const closeVideo = () => setActiveVideo(null);

  return (
    <main
      className="min-h-screen overflow-hidden bg-white text-[#102b40] antialiased"
      onContextMenu={(event) => event.preventDefault()}
    >
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
        }

        ::selection {
          background: #91ceff;
          color: #102b40;
        }

        img,
        video {
          -webkit-user-drag: none;
          user-select: none;
        }

        .hero-grid {
          background-image:
            linear-gradient(rgba(3,90,161,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(3,90,161,.045) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        .blue-glow {
          background: radial-gradient(circle, rgba(145,206,255,.5), transparent 70%);
          filter: blur(30px);
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
        }
      `}</style>

      {/* HEADER */}

   
<header className="sticky top-0 z-40 border-b border-[#e4edf5]/80 bg-white/90 backdrop-blur-xl">
  <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
    {/* NAME / WORDMARK */}
    <a
      href="#home"
      aria-label="Wubete Gobeze home"
      className="group flex flex-col leading-none"
    >
      <span className="text-xl font-black tracking-[-0.06em] text-[#102b40] transition-colors group-hover:text-[#035aa1] sm:text-2xl">
        Wub Porfolio<span className="text-[#035aa1]">.</span>
      </span>
      
    </a>

    {/* NAVIGATION */}
    <div className="flex items-center gap-5 sm:gap-8">
      <a
        href="#work"
        className="relative py-2 text-xs font-bold text-[#587084] transition-colors hover:text-[#035aa1] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#035aa1] after:transition-all hover:after:w-full sm:text-sm"
      >
        Work
      </a>

      <a
        href="#about"
        className="relative hidden py-2 text-xs font-bold text-[#587084] transition-colors hover:text-[#035aa1] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#035aa1] after:transition-all hover:after:w-full sm:block sm:text-sm"
      >
        About
      </a>

      <a
        href="#contact"
        className="group inline-flex items-center gap-2 rounded-full bg-[#035aa1] px-5 py-3 text-xs font-bold text-white shadow-md shadow-[#035aa1]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102b40] hover:shadow-lg hover:shadow-[#035aa1]/20 sm:px-6 sm:text-sm"
      >
        Let's Talk
        <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  </nav>
</header>


      {/* HERO */}

      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#f2f8fd]"
      >
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-80" />
        <div className="blue-glow pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full" />
        <div className="blue-glow pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full" />

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.65, staggerChildren: 0.1 }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c9e1f4] bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#035aa1]"
            >
              <span className="h-2 w-2 rounded-full bg-[#035aa1]" />
              Creative Designer & Digital Creator
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-6xl font-black leading-[0.92] tracking-[-0.065em] text-[#102b40] sm:text-7xl md:text-8xl lg:text-[6.5rem]"
            >
              Wubete
              <br />
              Gobeze<span className="text-[#035aa1]">.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-lg font-semibold leading-8 text-[#174566] sm:text-xl"
            >
              I help businesses build distinctive brands and meaningful
              digital experiences.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-lg text-sm leading-7 text-[#587084] sm:text-base"
            >
              I create thoughtful visual identities, engaging social media
              designs, motion graphics, and digital experiences that help
              businesses communicate with confidence.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-3 rounded-full bg-[#035aa1] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#035aa1]/15 transition hover:-translate-y-1 hover:bg-[#102b40]"
              >
                Explore my work
                <FiArrowRight />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#b9d8ee] bg-white px-6 py-3.5 text-sm font-bold text-[#174566] transition hover:-translate-y-1 hover:border-[#035aa1] hover:text-[#035aa1]"
              >
                Let's talk
                <FiArrowUpRight />
              </a>
            </motion.div>
          </motion.div>

          {/* PURPOSE-FOCUSED HERO VISUAL */}

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto aspect-[4/4.3] w-full max-w-[390px]"
          >
            <div className="absolute inset-3 rotate-[-5deg] rounded-[2rem] border border-[#c9e1f4] bg-white/60" />

            <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#91ceff] via-[#3488c6] to-[#035aa1] shadow-2xl shadow-[#035aa1]/20">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/30" />
              <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#102b40]/20 blur-2xl" />

              <div className="relative flex h-full flex-col justify-between p-7 text-white sm:p-9">
                <div className="flex items-center justify-end">
                  <span className="rounded-full border border-white/50 px-3 py-1 text-[9px] font-bold">
                    CREATIVE STUDIO
                  </span>
                </div>

                <div>
                  <p className="text-5xl font-black leading-[0.86] tracking-[0.07em] sm:text-6xl">
                    DESIGN
                    <br />
                    WITH
                    <br />
                    PURPOSE<span className="text-[#d8efff]">.</span>
                  </p>

                  <div className="mt-6 h-px bg-white/50" />

                  <p className="mt-4 text-xs font-semibold text-white/90">
                    Brand Identity · Motion Design · Digital Experiences
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WORK */}

      <section
        id="work"
        className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          {/* BRAND IDENTITY */}

          <div className="mb-24">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#035aa1]">
                  Branding
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#102b40] sm:text-3xl">
                  Brand Design
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#035aa1] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#102b40]"
              >
                <FiFileText />
                Read brand guidelines
                <FiArrowUpRight />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
              {brandGallery.map((image, index) => (
                <ImageCard
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  index={index}
                  portrait
                  onClick={() =>
                    openGallery(brandGallery, index, "branding")
                  }
                />
              ))}
            </div>
          </div>

          {/* SOCIAL MEDIA */}

          <div className="mb-24">
            <div className="mb-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#035aa1]">
                Social media
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#102b40] sm:text-3xl">
                Social Media Design
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#587084]">
                Engaging visual content designed to communicate clearly,
                capture attention, and maintain brand consistency.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
              {socialGallery.map((image, index) => (
                <ImageCard
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  index={index}
                  onClick={() =>
                    openGallery(socialGallery, index, "social")
                  }
                />
              ))}
            </div>
          </div>

          {/* MOTION DESIGN */}

          <div className="mb-24">
            <div className="mb-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#035aa1]">
                Motion
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#102b40] sm:text-3xl">
                Motion Design
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#587084]">
                Bringing creative ideas and brand stories to life through
                movement and visual storytelling.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {MOTION_VIDEOS.map((video, index) => (
                <VideoCard
                  key={video.src}
                  video={video}
                  index={index}
                  onPlay={() => setActiveVideo(video)}
                />
              ))}
            </div>
          </div>

          {/* WEBSITE DESIGN */}

          <div>
            <div className="mb-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#035aa1]">
                Digital experience
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#102b40] sm:text-3xl">
                Website Design
              </h3>
            </div>

            <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#e1edf6] bg-[#f2f8fd] p-5 sm:p-8 md:grid-cols-[1.2fr_.8fr]">
              <a
                href={WEBSITE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Queenly Coffee website"
                className="group overflow-hidden rounded-2xl bg-white"
              >
                <img
                  src={WEBSITE_MOCKUP}
                  alt="Queenly Coffee website mockup"
                  loading="lazy"
                  draggable="false"
                  onContextMenu={(event) => event.preventDefault()}
                  className="w-full select-none object-contain transition duration-500 group-hover:scale-[1.03]"
                />
              </a>

              <div className="py-2 md:py-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#035aa1]">
                  Featured website
                </p>

                <h4 className="mt-3 text-3xl font-bold text-[#102b40]">
                  Queenly Coffee
                </h4>

                <p className="mt-4 text-sm leading-7 text-[#587084]">
                  A digital experience created to bring the Queenly Coffee
                  brand online through a clear and engaging website.
                </p>

                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#035aa1] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#102b40]"
                >
                  Visit live website
                  <FiExternalLink />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="scroll-mt-20 bg-[#f2f8fd] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#035aa1]">
              About me
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#102b40] sm:text-4xl">
              Thoughtful design.
              <br />
              Meaningful results.
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#587084] sm:text-base">
            I'm Wubete Gobeze, a creative designer focused on helping
            businesses express their ideas through strong visual identities
            and digital experiences. My approach combines creativity,
            clarity, and purpose to create design that connects with people
            and gives brands a distinctive presence.
          </p>
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="scroll-mt-20 relative overflow-hidden bg-[#102b40] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="blue-glow pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full opacity-60" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#91ceff]">
              Let's work together
            </p>

            <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Have a project in mind?
              <br />
              <span className="text-[#91ceff]">Let's create something.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
              Whether you need a new brand identity, creative content, or
              a digital experience, I'd love to hear about your project.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#91ceff] px-5 py-3.5 text-xs font-bold text-[#102b40] transition hover:-translate-y-1 hover:bg-white sm:text-sm"
              >
                <FiMessageCircle />
                WhatsApp
                <FiArrowUpRight />
              </a>

              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-white/10 sm:text-sm"
              >
                <FiSend />
                Telegram
                <FiArrowUpRight />
              </a>

              <a
                href={CONTACT.phone}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-white/10 sm:text-sm"
              >
                <FiPhone />
                Call me
              </a>
            </div>
          </div>

          {/* FOOTER */}

          <footer className="mt-20 flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <a href="#home" aria-label="Back to top">
              <BrandLogo light />
            </a>

            <p className="text-xs text-white/50">
              Creative Designer · Digital Creator
            </p>

            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} Wub Portfolio
            </p>
          </footer>
        </div>
      </section>

      {/* INTERACTIVE MODALS */}

      <ImageViewer
        viewer={imageViewer}
        onClose={closeImageViewer}
        onNavigate={navigateImage}
      />

      <VideoPlayer
        video={activeVideo}
        onClose={closeVideo}
      />

      <PDFReader
        isOpen={pdfOpen}
        onClose={closePDF}
      />
    </main>
  );
}
