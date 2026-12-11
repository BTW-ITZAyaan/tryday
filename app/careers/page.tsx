"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { careers, careerCategories, type Career, type CareerCategory } from "@/data/careers";

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory | "All">("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for nav shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredCareers = useMemo(() => {
    let result = careers;
    if (selectedCategory !== "All") {
      result = result.filter((c) => c.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const lower = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(lower) ||
          c.category.toLowerCase().includes(lower) ||
          c.shortDescription.toLowerCase().includes(lower)
      );
    }
    return result;
  }, [searchQuery, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    careers.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <>
      {/* Animated background - consistent with home page */}
      <div className="bg-fx" aria-hidden="true">
        <span className="bg-grid" />
        <span className="ambient ambient-a" />
        <span className="ambient ambient-b" />
        <span className="ambient ambient-c" />
        <span className="bg-spot" />
      </div>

      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* Navigation - consistent with home page */}
      <header className={`nav ${isScrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a className="logo" href="/" aria-label="Tryday home">
            <span className="logo-mark" aria-hidden="true">
              T
            </span>
            Tryday
          </a>
          <nav aria-label="Main">
            <a href="/#how">How it works</a>
            <a href="/#fields">Fields</a>
            <a href="/#companies">For companies</a>
            <a className="btn btn-primary btn-sm magnetic" href="/#join">
              Join the waitlist
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero Section */}
        <section className="hero hero-careers" aria-labelledby="careers-title">
          <div className="wrap">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-badge" data-reveal>
                <Sparkles className="badge-icon" size={16} aria-hidden="true" />
                <span>All Professions</span>
              </div>
              <h1 id="careers-title" className="hero-headline" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
                <span className="word" style={{ "--i": 0 } as React.CSSProperties}>Explore</span>
                <span className="word" style={{ "--i": 1 } as React.CSSProperties}>every</span>
                <span className="word" style={{ "--i": 2 } as React.CSSProperties}>career</span>
                <span className="word" style={{ "--i": 3 } as React.CSSProperties}>path</span>
              </h1>
              <p className="lede rise" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
                Browse all available career trials. Filter by category, search by keyword,
                and find the work you&apos;d actually enjoy doing.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters & Search */}
        <section className="section section-filters" aria-labelledby="filters-title">
          <div className="wrap">
            <div className="filters-bar">
              {/* Search */}
              <div className="search-wrapper" data-reveal>
                <label htmlFor="career-search" className="sr-only">Search careers</label>
                <div className="search-input-group">
                  <Search className="search-icon" size={20} aria-hidden="true" />
                  <input
                    id="career-search"
                    type="search"
                    placeholder="Search careers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                    autoComplete="off"
                  />
                  {searchQuery && (
                    <motion.button
                      className="search-clear"
                      onClick={() => setSearchQuery("")}
                      whileTap={{ scale: 0.9 }}
                      aria-label="Clear search"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Category Filter */}
              <div className="filter-wrapper" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
                <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                <div className="filter-trigger" onClick={() => setIsFilterOpen(!isFilterOpen)}>
                  <Filter className="filter-icon" size={20} aria-hidden="true" />
                  <span className="filter-label">
                    {selectedCategory === "All" ? "All categories" : selectedCategory}
                  </span>
                  <ChevronDown
                    className={`filter-chevron ${isFilterOpen ? "open" : ""}`}
                    size={16}
                    aria-hidden="true"
                  />
                </div>

                <AnimatePresence>
                  {isFilterOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="filter-dropdown"
                    >
                      <button
                        className={`filter-option ${selectedCategory === "All" ? "active" : ""}`}
                        onClick={() => {
                          setSelectedCategory("All");
                          setIsFilterOpen(false);
                        }}
                      >
                        <span>All categories</span>
                        <span className="filter-count">{careers.length}</span>
                      </button>
                      {careerCategories.map((cat) => (
                        <button
                          key={cat}
                          className={`filter-option ${selectedCategory === cat ? "active" : ""}`}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setIsFilterOpen(false);
                          }}
                        >
                          <span>{cat}</span>
                          <span className="filter-count">{categoryCounts[cat] || 0}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Results count */}
            <motion.p
              className="results-count"
              initial={false}
              animate={{ opacity: 1 }}
              key={filteredCareers.length}
            >
              {filteredCareers.length} {filteredCareers.length === 1 ? "career" : "careers"} found
              {selectedCategory !== "All" && (
                <>
                  <span className="results-divider" aria-hidden="true">·</span>
                  <span className="results-category">in {selectedCategory}</span>
                </>
              )}
            </motion.p>
          </div>
        </section>

        {/* Careers Grid */}
        <section className="section section-careers" aria-labelledby="careers-list-title">
          <div className="wrap">
            <h2 id="careers-list-title" className="sr-only">
              Career list
            </h2>

            {filteredCareers.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="no-results"
              >
                <Search className="no-results-icon" size={48} aria-hidden="true" />
                <h3>No careers match your search</h3>
                <p>Try a different keyword or clear your filters.</p>
                <motion.button
                  className="btn btn-quiet"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Clear filters
                </motion.button>
              </motion.div>
            ) : (
              <ul className="careers-grid" role="list">
                {filteredCareers.map((career, index) => (
                  <CareerCard key={career.id} career={career} index={index} />
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="section section-cta" aria-labelledby="cta-title">
          <div className="wrap cta-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 id="cta-title" className="section-title">
                Ready to try one?
              </h2>
              <p className="lede">
                Your first trial is free. Pick a career, do the work, and see how it feels.
              </p>
              <a className="btn btn-primary btn-lg magnetic" href="/#join">
                Join the waitlist
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span className="logo">
            <span className="logo-mark" aria-hidden="true">
              T
            </span>
            Tryday
          </span>
          <p>Work you can try before you commit to it.</p>
        </div>
      </footer>
    </>
  );
}

function CareerCard({ career, index }: { career: Career; index: number }) {
  const delay = Math.min(index * 0.06, 0.5);

  return (
    <motion.li
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className="career-card glow-card"
      style={{
        "--card-accent": career.color,
        "--card-gradient-from": career.gradientFrom,
        "--card-gradient-to": career.gradientTo,
      } as React.CSSProperties}
    >
      <a href={career.link} className="career-card-link" aria-label={`View ${career.name} career`}>
        {/* Icon/Visual area */}
        <div className="career-card-visual" aria-hidden="true">
          <CareerIcon career={career} />
          <div className="career-card-glow" />
        </div>

        {/* Content */}
        <div className="career-card-content">
          <div className="career-card-meta">
            <span className="career-category">{career.category}</span>
            <span className="career-tag">Trial available</span>
          </div>
          <h3 className="career-name">{career.name}</h3>
          <p className="career-description">{career.shortDescription}</p>
        </div>

        {/* Arrow indicator */}
        <motion.div
          className="career-card-arrow"
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <ChevronRight size={20} />
        </motion.div>
      </a>
    </motion.li>
  );
}

function CareerIcon({ career }: { career: Career }) {
  // Map lucide icon names to simple SVG representations
  // In production, these would be actual SVG icons or images
  const iconSvg = getIconSvg(career.icon);

  return (
    <div
      className="career-icon"
      style={{
        background: `linear-gradient(135deg, ${career.gradientFrom}, ${career.gradientTo})`,
      } as React.CSSProperties}
    >
      <div className="career-icon-inner" dangerouslySetInnerHTML={{ __html: iconSvg }} />
    </div>
  );
}

function getIconSvg(iconName: string): string {
  const icons: Record<string, string> = {
    coins: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><circle cx="8" cy="8" r="6"/><circle cx="16" cy="16" r="6"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>`,
    megaphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><path d="M4.2 5.2c-.9.4-1.5 1.3-1.5 2.3v11c0 1 .6 1.9 1.5 2.3l7 3.5c.9.4 1.7.1 1.7-.8V7.5c0-.9-.8-1.2-1.7-.8z"/><path d="M13 17v-2a2 2 0 0 1 2-2h2"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    "file-check": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 18H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/><polyline points="9 12 12 15 18 9"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    "bar-chart-3": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><circle cx="13.5" cy="13.5" r="9.5"/><circle cx="13.5" cy="13.5" r="5.5"/><circle cx="13.5" cy="13.5" r="2.5"/></svg>`,
    headphones: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
  };
  return icons[iconName] || icons.code;
}