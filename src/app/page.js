"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useAnimation } from "framer-motion";

// ─── COMPLETE MOVIE DATABASE ───────────────────────────────────────────────────
const MOVIES = [
  {
    id: "interstellar",
    title: "Interstellar",
    year: "2014",
    genre: ["Sci-Fi", "Drama", "Adventure"],
    rating: "8.7",
    runtime: "169 min",
    director: "Christopher Nolan",
    poster: "/movies/Interstellar.jpg",
    thumbnail: "/posters/interstellar.jpg",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. A breathtaking journey through the cosmos that redefines human understanding of time and love.",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    glowColor: "#00d4ff",
    glowRgb: "0, 212, 255",
    envClass: "env-interstellar",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(6, 182, 212, 0.08) 0%, transparent 70%)",
    matchScore: 98,
    aiAnalysis: { "Visual Grandeur": 98, "Narrative Complexity": 92, "Scientific Depth": 85, "Emotional Weight": 94 },
    moodTags: ["Mind-Bending", "Emotional", "Epic"],
    accolades: "5 Academy Award Nominations • BAFTA Winner"
  },
  {
    id: "inception",
    title: "Inception",
    year: "2010",
    genre: ["Sci-Fi", "Thriller", "Action"],
    rating: "8.8",
    runtime: "148 min",
    director: "Christopher Nolan",
    poster: "/movies/Inception.jpg",
    thumbnail: "/posters/inception.jpg",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
    tagline: "Your mind is the scene of the crime.",
    glowColor: "#3b82f6",
    glowRgb: "59, 130, 246",
    envClass: "env-inception",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(59, 130, 246, 0.08) 0%, transparent 70%)",
    matchScore: 97,
    aiAnalysis: { "Narrative Complexity": 97, "Visual Design": 95, "Sound Architecture": 95, "Mind-Bending": 100 },
    moodTags: ["Thriller", "Mind-Bending", "Action"],
    accolades: "4 Academy Awards • Golden Globe Winner"
  },
  {
    id: "dune",
    title: "Dune",
    year: "2021",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    rating: "8.2",
    runtime: "155 min",
    director: "Denis Villeneuve",
    poster: "/movies/dune.jpg",
    thumbnail: "/posters/dune.jpg",
    description: "Paul Atreides, a brilliant and gifted young man born into a great destiny, must travel to Arrakis — the most dangerous planet in the universe — to ensure the future of his people.",
    tagline: "Beyond fear. Destiny awaits.",
    glowColor: "#f59e0b",
    glowRgb: "245, 158, 11",
    envClass: "env-dune",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(245, 158, 11, 0.08) 0%, transparent 70%)",
    matchScore: 94,
    aiAnalysis: { "Cinematography": 99, "World Building": 98, "Sound Design": 98, "Visual Scale": 97 },
    moodTags: ["Epic", "Adventure", "Sci-Fi"],
    accolades: "6 Academy Awards • BAFTA Winner"
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    year: "2023",
    genre: ["Biography", "Drama", "History"],
    rating: "8.4",
    runtime: "180 min",
    director: "Christopher Nolan",
    poster: "/movies/oppenheimer.jpg",
    thumbnail: "/posters/oppenheimer.jpg",
    description: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during WWII, capturing the moral weight of reshaping history.",
    tagline: "The world forever changes.",
    glowColor: "#f97316",
    glowRgb: "249, 115, 22",
    envClass: "env-oppenheimer",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(249, 115, 22, 0.08) 0%, transparent 70%)",
    matchScore: 96,
    aiAnalysis: { "Historical Depth": 94, "Tension Building": 96, "Acting Mastery": 98, "Score": 95 },
    moodTags: ["Intense", "Historical", "Drama"],
    accolades: "7 Academy Awards • Box Office Phenomenon"
  },
  {
    id: "blade-runner-2049",
    title: "Blade Runner 2049",
    year: "2017",
    genre: ["Sci-Fi", "Mystery", "Drama"],
    rating: "8.0",
    runtime: "164 min",
    director: "Denis Villeneuve",
    poster: "/movies/bladerunner2049.jpg",
    thumbnail: "/posters/bladerunner2049.jpg",
    description: "A new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos.",
    tagline: "The key to the future is finally unearthed.",
    glowColor: "#a855f7",
    glowRgb: "168, 85, 247",
    envClass: "env-bladerunner",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(168, 85, 247, 0.08) 0%, transparent 70%)",
    matchScore: 99,
    aiAnalysis: { "Visual Aesthetics": 100, "Neo-Noir Atmosphere": 98, "Philosophical Depth": 92, "Cinematography": 100 },
    moodTags: ["Neo-Noir", "Philosophical", "Visual"],
    accolades: "2 Academy Awards • Roger Deakins' Masterwork"
  },
  {
    id: "arrival",
    title: "Arrival",
    year: "2016",
    genre: ["Sci-Fi", "Drama", "Mystery"],
    rating: "7.9",
    runtime: "116 min",
    director: "Denis Villeneuve",
    poster: "/movies/arrival.jpg",
    thumbnail: "/posters/arrival.jpg",
    description: "A linguist works with the military to communicate with alien entities that have arrived on Earth, uncovering a perception-shifting concept of time.",
    tagline: "Why are they here?",
    glowColor: "#14b8a6",
    glowRgb: "20, 184, 166",
    envClass: "env-arrival",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(20, 184, 166, 0.08) 0%, transparent 70%)",
    matchScore: 95,
    aiAnalysis: { "Linguistic Depth": 96, "Narrative Symmetry": 94, "Emotional Core": 98, "Atmosphere": 95 },
    moodTags: ["Emotional", "Cerebral", "Sci-Fi"],
    accolades: "8 Academy Award Nominations"
  },
  {
    id: "thedarkknight",
    title: "The Dark Knight",
    year: "2008",
    genre: ["Action", "Crime", "Drama"],
    rating: "9.0",
    runtime: "152 min",
    director: "Christopher Nolan",
    poster: "/movies/thedarkknight.jpg",
    thumbnail: "/posters/thedarkknight.jpg",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and philosophical tests.",
    tagline: "Why so serious?",
    glowColor: "#64748b",
    glowRgb: "100, 116, 139",
    envClass: "env-darkknight",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(71, 85, 105, 0.1) 0%, transparent 70%)",
    matchScore: 91,
    aiAnalysis: { "Antagonist Complexity": 100, "Action Choreography": 98, "Narrative Weight": 95, "Acting": 100 },
    moodTags: ["Intense", "Action", "Psychological"],
    accolades: "2 Academy Awards • Heath Ledger's Legacy"
  },
  {
    id: "theprestige",
    title: "The Prestige",
    year: "2006",
    genre: ["Drama", "Mystery", "Sci-Fi"],
    rating: "8.5",
    runtime: "130 min",
    director: "Christopher Nolan",
    poster: "/movies/theprestige.jpg",
    thumbnail: "/posters/theprestige.jpg",
    description: "Two stage magicians in 1890s London engage in a fierce battle to create the ultimate illusion while sacrificing everything they hold dear.",
    tagline: "Are you watching closely?",
    glowColor: "#6366f1",
    glowRgb: "99, 102, 241",
    envClass: "env-prestige",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(79, 70, 229, 0.08) 0%, transparent 70%)",
    matchScore: 93,
    aiAnalysis: { "Structural Twists": 99, "Tension Building": 92, "Visual Period Design": 90, "Narrative": 97 },
    moodTags: ["Mystery", "Psychological", "Thriller"],
    accolades: "BAFTA Nominated • Critics' Choice"
  },
  {
    id: "fightclub",
    title: "Fight Club",
    year: "1999",
    genre: ["Drama", "Thriller"],
    rating: "8.8",
    runtime: "139 min",
    director: "David Fincher",
    poster: "/movies/fightclub.jpg",
    thumbnail: "/posters/fightclub.jpg",
    description: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much more dangerous.",
    tagline: "Mischief. Mayhem. Soap.",
    glowColor: "#dc2626",
    glowRgb: "220, 38, 38",
    envClass: "env-fightclub",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(220, 38, 38, 0.07) 0%, transparent 70%)",
    matchScore: 94,
    aiAnalysis: { "Subversive Themes": 98, "Character Paradox": 97, "Visual Style": 94, "Cult Impact": 100 },
    moodTags: ["Dark", "Subversive", "Thriller"],
    accolades: "Cult Classic • 25 Years of Influence"
  },
  {
    id: "joker",
    title: "Joker",
    year: "2019",
    genre: ["Crime", "Drama", "Thriller"],
    rating: "8.4",
    runtime: "122 min",
    director: "Todd Phillips",
    poster: "/movies/joker.jpg",
    thumbnail: "/posters/joker.jpg",
    description: "A gritty character study of Arthur Fleck, a man disregarded by society, who becomes Gotham's infamous clown prince of crime through a descent into madness.",
    tagline: "Put on a happy face.",
    glowColor: "#7c2d12",
    glowRgb: "124, 45, 18",
    envClass: "env-joker",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(220, 38, 38, 0.07) 0%, transparent 70%)",
    matchScore: 92,
    aiAnalysis: { "Psychological Study": 97, "Acting Mastery": 99, "Atmospheric": 90, "Character Arc": 97 },
    moodTags: ["Psychological", "Dark", "Drama"],
    accolades: "2 Academy Awards • Venice Golden Lion"
  },
  {
    id: "parasite",
    title: "Parasite",
    year: "2019",
    genre: ["Comedy", "Drama", "Thriller"],
    rating: "8.6",
    runtime: "132 min",
    director: "Bong Joon-ho",
    poster: "/movies/parasite.jpg",
    thumbnail: "/posters/parasite.jpg",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    tagline: "Act like you own the place.",
    glowColor: "#16a34a",
    glowRgb: "22, 163, 74",
    envClass: "env-arrival",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(22, 163, 74, 0.07) 0%, transparent 70%)",
    matchScore: 96,
    aiAnalysis: { "Social Satire": 99, "Plot Precision": 96, "Tension Building": 95, "Direction": 98 },
    moodTags: ["Thriller", "Satirical", "Dark Comedy"],
    accolades: "4 Academy Awards • Palme d'Or Winner"
  },
  {
    id: "whiplash",
    title: "Whiplash",
    year: "2014",
    genre: ["Drama", "Music"],
    rating: "8.5",
    runtime: "106 min",
    director: "Damien Chazelle",
    poster: "/movies/whiplash.jpg",
    thumbnail: "/posters/whiplash.jpg",
    description: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an unrelenting, sadistic instructor.",
    tagline: "The road to greatness can take you to the edge.",
    glowColor: "#d97706",
    glowRgb: "217, 119, 6",
    envClass: "env-oppenheimer",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(217, 119, 6, 0.08) 0%, transparent 70%)",
    matchScore: 94,
    aiAnalysis: { "Editing Cadence": 99, "Acting Tension": 98, "Auditory Rhythm": 97, "Pacing": 96 },
    moodTags: ["Intense", "Drama", "Music"],
    accolades: "3 Academy Awards • Sundance Grand Jury Prize"
  },
  {
    id: "exmachina",
    title: "Ex Machina",
    year: "2014",
    genre: ["Sci-Fi", "Drama", "Thriller"],
    rating: "7.7",
    runtime: "108 min",
    director: "Alex Garland",
    poster: "/movies/exmachina.jpg",
    thumbnail: "/posters/exmachina.jpg",
    description: "A programmer is selected to participate in a groundbreaking experiment in synthetic intelligence, evaluating a highly advanced humanoid AI named Ava.",
    tagline: "What happens to me if I fail your test?",
    glowColor: "#0ea5e9",
    glowRgb: "14, 165, 233",
    envClass: "env-inception",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(14, 165, 233, 0.07) 0%, transparent 70%)",
    matchScore: 97,
    aiAnalysis: { "AI Ethics": 98, "Atmospheric Tension": 94, "Minimalist Design": 92, "Philosophical": 97 },
    moodTags: ["Philosophical", "Sci-Fi", "Thriller"],
    accolades: "Academy Award Winner • BAFTA Nominated"
  },
  {
    id: "tenet",
    title: "Tenet",
    year: "2020",
    genre: ["Action", "Sci-Fi", "Thriller"],
    rating: "7.3",
    runtime: "150 min",
    director: "Christopher Nolan",
    poster: "/movies/tenet.jpg",
    thumbnail: "/posters/tenet.jpg",
    description: "Armed with only one word, Tenet, and fighting for the survival of the entire world, a Protagonist journeys through a twilight world of international espionage.",
    tagline: "Time runs out.",
    glowColor: "#0891b2",
    glowRgb: "8, 145, 178",
    envClass: "env-interstellar",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(8, 145, 178, 0.08) 0%, transparent 70%)",
    matchScore: 95,
    aiAnalysis: { "Structural Inversion": 100, "Action Scale": 96, "Sound Design": 96, "Visual Ambition": 94 },
    moodTags: ["Action", "Mind-Bending", "Espionage"],
    accolades: "Academy Award Winner • IMAX Spectacle"
  },
  {
    id: "avatar",
    title: "Avatar",
    year: "2009",
    genre: ["Sci-Fi", "Adventure", "Fantasy"],
    rating: "7.9",
    runtime: "162 min",
    director: "James Cameron",
    poster: "/movies/avatar.jpg",
    thumbnail: "/posters/avatar.jpg",
    description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting the world he feels is his home.",
    tagline: "Enter the world.",
    glowColor: "#0284c7",
    glowRgb: "2, 132, 199",
    envClass: "env-interstellar",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(2, 132, 199, 0.08) 0%, transparent 70%)",
    matchScore: 91,
    aiAnalysis: { "Visual Revolution": 100, "World Building": 99, "Technical Mastery": 100, "Immersion": 97 },
    moodTags: ["Epic", "Fantasy", "Visual"],
    accolades: "3 Academy Awards • Global Box Office Record"
  },
  {
    id: "shutterisland",
    title: "Shutter Island",
    year: "2010",
    genre: ["Mystery", "Thriller", "Drama"],
    rating: "8.2",
    runtime: "138 min",
    director: "Martin Scorsese",
    poster: "/movies/shutterisland.jpg",
    thumbnail: "/posters/shutterisland.jpg",
    description: "In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane on remote Shutter Island.",
    tagline: "Someone is missing.",
    glowColor: "#4f46e5",
    glowRgb: "79, 70, 229",
    envClass: "env-prestige",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(79, 70, 229, 0.07) 0%, transparent 70%)",
    matchScore: 95,
    aiAnalysis: { "Paranoia Building": 98, "Structural Twists": 96, "Gothic Atmosphere": 92, "Direction": 94 },
    moodTags: ["Mystery", "Psychological", "Thriller"],
    accolades: "Box Office Hit • Twist Ending Icon"
  },
  {
    id: "gravity",
    title: "Gravity",
    year: "2013",
    genre: ["Sci-Fi", "Thriller", "Drama"],
    rating: "7.7",
    runtime: "91 min",
    director: "Alfonso Cuarón",
    poster: "/movies/gravity.jpg",
    thumbnail: "/posters/gravity.jpg",
    description: "Two astronauts work together to survive after an accident leaves them stranded in deep orbit with no connection to Earth.",
    tagline: "Don't let go.",
    glowColor: "#64748b",
    glowRgb: "100, 116, 139",
    envClass: "env-darkknight",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(100, 116, 139, 0.08) 0%, transparent 70%)",
    matchScore: 90,
    aiAnalysis: { "Technical Realism": 96, "Cinematography": 98, "Tension": 96, "Survival Drama": 90 },
    moodTags: ["Survival", "Sci-Fi", "Intense"],
    accolades: "7 Academy Awards • BAFTA Winner"
  },
  {
    id: "everythingeverywhere",
    title: "Everything Everywhere All at Once",
    year: "2022",
    genre: ["Sci-Fi", "Comedy", "Drama"],
    rating: "8.0",
    runtime: "139 min",
    director: "The Daniels",
    poster: "/movies/everythingeverywhere.jpg",
    thumbnail: "/posters/everythingeverywhere.jpg",
    description: "A middle-aged laundromat owner is swept up into an adventure where she alone can save existence by exploring universes and connecting with parallel versions of herself.",
    tagline: "The universe is so much bigger than you realize.",
    glowColor: "#ec4899",
    glowRgb: "236, 72, 153",
    envClass: "env-bladerunner",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(236, 72, 153, 0.07) 0%, transparent 70%)",
    matchScore: 98,
    aiAnalysis: { "Creative Ambition": 100, "Emotional Resonance": 98, "Visual Chaos": 97, "Heart": 99 },
    moodTags: ["Chaotic", "Emotional", "Multiverse"],
    accolades: "7 Academy Awards • A24's Greatest Achievement"
  },
  {
    id: "topgunmaverick",
    title: "Top Gun: Maverick",
    year: "2022",
    genre: ["Action", "Drama"],
    rating: "8.3",
    runtime: "130 min",
    director: "Joseph Kosinski",
    poster: "/movies/topgunmaverick.jpg",
    thumbnail: "/posters/topgunmaverick.jpg",
    description: "After thirty years, Maverick continues to push the envelope as a top naval aviator, leading elite Top Gun graduates on a mission that demands the ultimate sacrifice.",
    tagline: "Feel the need... the need for speed.",
    glowColor: "#0369a1",
    glowRgb: "3, 105, 161",
    envClass: "env-darkknight",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(3, 105, 161, 0.08) 0%, transparent 70%)",
    matchScore: 93,
    aiAnalysis: { "Practical Aerial FX": 100, "Action Pacing": 98, "Nostalgia Factor": 94, "Crowd Pleaser": 99 },
    moodTags: ["Action", "Nostalgic", "Thrilling"],
    accolades: "Academy Award Winner • $1.49B Box Office"
  },
  {
    id: "madmaxfuryroad",
    title: "Mad Max: Fury Road",
    year: "2015",
    genre: ["Action", "Adventure", "Sci-Fi"],
    rating: "8.1",
    runtime: "120 min",
    director: "George Miller",
    poster: "/movies/madmaxfuryroad.jpg",
    thumbnail: "/posters/madmaxfuryroad.jpg",
    description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland with the aid of a group of female prisoners and a drifter.",
    tagline: "What a lovely day.",
    glowColor: "#c2410c",
    glowRgb: "194, 65, 12",
    envClass: "env-oppenheimer",
    bgAtmosphere: "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(194, 65, 12, 0.08) 0%, transparent 70%)",
    matchScore: 97,
    aiAnalysis: { "Practical Stunts": 100, "Visual Contrast": 96, "Action Design": 100, "World Building": 94 },
    moodTags: ["Action", "Post-Apocalyptic", "Visceral"],
    accolades: "6 Academy Awards • Decade's Best Action Film"
  }
];

// HERO FEATURED MOVIES (top 8 for slideshow)
const HERO_MOVIES = MOVIES.slice(0, 8);

// TRENDING TOP 10
const TRENDING = [
  MOVIES[0], MOVIES[4], MOVIES[1], MOVIES[2], MOVIES[3],
  MOVIES[6], MOVIES[8], MOVIES[5], MOVIES[10], MOVIES[11]
];

// Seeded pseudo-random (mulberry32) for hydration-safe deterministic values
function seededRand(seed) {
  let s = seed;
  return function() {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ─── TILT CARD (3D hover effect) ──────────────────────────────────────────────────
function TiltCard({ children, glowRgb = "0,212,255", intensity = 1, className = "", style = {} }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);

  const handleMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width  - 0.5;
    const cy = (e.clientY - rect.top)  / rect.height - 0.5;
    setTilt({ x: cy * -18 * intensity, y: cx * 18 * intensity });
  }, [intensity]);

  const handleLeave = useCallback(() => {
    setIsHover(false);
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-card ${className}`}
      style={{
        ...style,
        transformStyle: "preserve-3d",
      }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: isHover ? 1.05 : 1,
        boxShadow: isHover
          ? `0 32px 80px rgba(0,0,0,0.8), 0 0 40px rgba(${glowRgb}, 0.2), 0 0 80px rgba(${glowRgb}, 0.06)`
          : `0 12px 40px rgba(0,0,0,0.5)`,
      }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      onMouseMove={handleMove}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={handleLeave}
    >
      {children}
      {/* Shimmer highlight on tilt */}
      {isHover && (
        <div
          className="absolute inset-0 rounded-inherit pointer-events-none"
          style={{
            borderRadius: "inherit",
            background: `linear-gradient(${135 + tilt.y * 2}deg, rgba(255,255,255,0.07) 0%, transparent 50%)`,
            zIndex: 10,
          }}
        />
      )}
    </motion.div>
  );
}

// ─── SECTION REVEAL (scroll-triggered) ──────────────────────────────────────────
function SectionReveal({ children, delay = 0, direction = "up" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const initial = {
    opacity: 0,
    y: direction === "up" ? 48 : direction === "down" ? -48 : 0,
    x: direction === "left" ? 48 : direction === "right" ? -48 : 0,
    scale: 0.97,
  };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={visible ? { opacity: 1, y: 0, x: 0, scale: 1 } : initial}
      transition={{ duration: 0.75, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}


// ─── STAR FIELD ───────────────────────────────────────────────────────────────
function StarField({ count = 120 }) {
  const stars = useMemo(() => {
    const rand = seededRand(42);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      size: rand() * 2 + 0.5,
      duration: rand() * 4 + 2,
      delay: rand() * 5,
      opacity: rand() * 0.6 + 0.1,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            "--duration": `${star.duration}s`,
            "--delay": `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// ─── FLOATING PARTICLES ────────────────────────────────────────────────────────
function Particles({ color = "rgba(0, 212, 255, 0.5)", count = 16 }) {
  const particles = useMemo(() => {
    const rand = seededRand(99);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      size: rand() * 3 + 1,
      dur: rand() * 4 + 3,
      delay: rand() * 5,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            "--size": `${p.size}px`,
            "--color": color,
            "--dur": `${p.dur}s`,
            "--delay": `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// ─── SCORE RING ───────────────────────────────────────────────────────────────
function ScoreRing({ score, color = "#00d4ff", size = 56 }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white font-bold" style={{ fontSize: size * 0.22, fontFamily: "var(--font-heading)" }}>
          {score}
        </span>
      </div>
    </div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
function AnalysisBar({ label, value, color }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>
          {label}
        </span>
        <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-heading)" }}>
          {value}
        </span>
      </div>
      <div className="progress-bar" style={{ "--progress": `${value}%` }} />
    </div>
  );
}

// ─── SPOTLIGHT VISUAL ─────────────────────────────────────────────────────────
function SpotlightEffect({ color }) {
  return (
    <div className="absolute inset-x-0 top-0 pointer-events-none" style={{ height: "110%" }}>
      {/* Outer beam */}
      <div
        className="absolute left-1/2 top-0"
        style={{
          transform: "translateX(-50%)",
          width: "200%",
          height: "100%",
          background: `conic-gradient(from -20deg at 50% 0%, transparent 0deg, ${color}08 20deg, ${color}15 40deg, ${color}08 60deg, transparent 80deg)`,
          animation: "beam-sweep 8s ease-in-out infinite",
        }}
      />
      {/* Inner core */}
      <div
        className="absolute left-1/2 top-0"
        style={{
          transform: "translateX(-50%)",
          width: "60%",
          height: "80%",
          background: `linear-gradient(to bottom, ${color}20 0%, ${color}08 40%, transparent 100%)`,
        }}
      />
      {/* Light source glow */}
      <div
        className="absolute left-1/2 top-0"
        style={{
          transform: "translateX(-50%)",
          width: "80px",
          height: "80px",
          background: `radial-gradient(circle, ${color}30 0%, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />
    </div>
  );
}

// ─── SIGN-IN MODAL ────────────────────────────────────────────────────────────
function SignInModal({ mode, onClose }) {
  const [tab, setTab] = useState(mode || "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onClose(); }, 1500);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          className="modal-panel"
          initial={{ scale: 0.88, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.88, opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer" }}
          >
            <svg width="12" height="12" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
              <path d="M11 1 1 11M1 1l10 10" strokeLinecap="round" />
            </svg>
          </button>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00d4ff, #7c3aed)", boxShadow: "0 0 20px rgba(0,212,255,0.3)" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="3" fill="white" opacity="0.9" />
                <path d="M8 1v2M8 13v2M1 8h2M13 8h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-white" style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem" }}>
                Stream<span style={{ color: "#00d4ff" }}>Sphere</span> <span style={{ color: "rgba(255,255,255,0.3)" }}>AI</span>
              </span>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="flex rounded-xl p-1 mb-7" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.05)" }}>
            {[["signin", "Sign In"], ["signup", "Create Account"]].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className="flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  fontFamily: "var(--font-heading)",
                  background: tab === key ? "rgba(0,212,255,0.1)" : "transparent",
                  color: tab === key ? "#00d4ff" : "rgba(255,255,255,0.35)",
                  border: tab === key ? "1px solid rgba(0,212,255,0.2)" : "1px solid transparent",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* OAuth providers */}
          <div className="flex flex-col gap-3">
            <button className="auth-provider-btn">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z" />
                <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.01c-.72.48-1.63.76-2.7.76-2.09 0-3.85-1.41-4.49-3.3H1.83v2.07A8 8 0 0 0 8.98 17z" />
                <path fill="#FBBC05" d="M4.49 10.51A4.8 4.8 0 0 1 4.24 9c0-.53.09-1.04.25-1.51V5.42H1.83A8 8 0 0 0 1 9c0 1.29.31 2.51.83 3.58l2.66-2.07z" />
                <path fill="#EA4335" d="M8.98 3.58c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.42L4.49 7.5C5.13 5.6 6.9 3.58 8.98 3.58z" />
              </svg>
              Continue with Google
            </button>
            <button className="auth-provider-btn">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="rgba(255,255,255,0.8)">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Continue with GitHub
            </button>
          </div>

          <div className="auth-divider">
            <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-body)" }}>or with email</span>
          </div>

          {/* Email form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              className="ai-input"
              style={{ padding: "13px 16px", fontSize: "0.9rem" }}
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="ai-input"
              style={{ padding: "13px 16px", fontSize: "0.9rem" }}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {tab === "signin" && (
              <div className="text-right">
                <span style={{ fontSize: "0.78rem", color: "rgba(0,212,255,0.7)", cursor: "pointer", fontFamily: "var(--font-body)" }}>Forgot password?</span>
              </div>
            )}
            <motion.button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2 mt-1"
              style={{ padding: "14px", fontSize: "0.9rem" }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  {tab === "signin" ? "Signing in..." : "Creating account..."}
                </>
              ) : (
                tab === "signin" ? "Sign In" : "Create Account"
              )}
            </motion.button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.75rem", color: "rgba(255,255,255,0.2)", marginTop: 16, fontFamily: "var(--font-body)" }}>
            By continuing, you agree to our{" "}
            <span style={{ color: "rgba(0,212,255,0.6)" }}>Terms</span> and{" "}
            <span style={{ color: "rgba(0,212,255,0.6)" }}>Privacy Policy</span>
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
function Navigation({ onAuthOpen }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className="mx-auto transition-all duration-500"
        style={{
          background: scrolled ? "rgba(2,4,8,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00d4ff, #7c3aed)", boxShadow: "0 0 20px rgba(0,212,255,0.4)" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="3" fill="white" opacity="0.9" />
                <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.2 3.2l1.4 1.4M11.4 11.4l1.4 1.4M3.2 12.8l1.4-1.4M11.4 4.6l1.4-1.4" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-white" style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", letterSpacing: "-0.02em" }}>
                Stream<span style={{ color: "#00d4ff" }}>Sphere</span>
              </span>
              <span className="ml-1.5 px-1.5 py-0.5 rounded" style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", fontFamily: "var(--font-heading)", fontSize: "0.6rem", letterSpacing: "0.15em" }}>
                AI
              </span>
            </div>
          </div>

          {/* Center nav links */}
          <div className="hidden md:flex items-center gap-8">
            {["Discover", "Trending", "My Sphere", "Collections"].map((label) => (
              <span key={label} className="nav-link">{label}</span>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div
              className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
            >
              <svg width="13" height="13" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round">
                <circle cx="5.5" cy="5.5" r="4.5" /><path d="m12 12-2.5-2.5" />
              </svg>
              <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.3)" }}>Search…</span>
              <span style={{ fontSize: "0.6rem", padding: "1px 5px", background: "rgba(255,255,255,0.05)", borderRadius: 4, color: "rgba(255,255,255,0.2)" }}>⌘K</span>
            </div>

            {/* Sign In */}
            <motion.button
              onClick={() => onAuthOpen("signin")}
              className="hidden sm:flex btn-ghost magnetic-btn"
              style={{ fontSize: "0.8rem", padding: "8px 16px" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              Sign In
            </motion.button>

            {/* Create Account */}
            <motion.button
              onClick={() => onAuthOpen("signup")}
              className="btn-primary magnetic-btn"
              style={{ fontSize: "0.8rem", padding: "9px 18px", background: "linear-gradient(135deg, #00d4ff, #7c3aed)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="hidden sm:inline">Create Account</span>
              <span className="sm:hidden">Join</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

// ─── CINEMATIC HERO SLIDESHOW ──────────────────────────────────────────────────
function CinematicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef(null);

  const movie = HERO_MOVIES[activeIndex];

  const goTo = useCallback((index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setPrevIndex(activeIndex);
    setTimeout(() => {
      setActiveIndex(index);
      setTimeout(() => {
        setIsTransitioning(false);
        setPrevIndex(null);
      }, 600);
    }, 200);
  }, [activeIndex, isTransitioning]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const next = (activeIndex + 1) % HERO_MOVIES.length;
      goTo(next);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, [activeIndex, goTo]);

  return (
    <section className="relative overflow-hidden" style={{ height: "100vh", minHeight: 700 }}>
      {/* Dynamic atmosphere background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id + "-bg"}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{ background: `radial-gradient(ellipse 90% 70% at 70% 40%, rgba(${movie.glowRgb}, 0.12) 0%, rgba(${movie.glowRgb}, 0.03) 50%, transparent 100%)` }}
        />
      </AnimatePresence>

      {/* Deep space background */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 120% 100% at 50% 0%, rgba(5,11,20,0.9) 0%, #020408 100%)" }} />
      <div className="absolute inset-0 space-grid" />
      <StarField count={150} />

      {/* Spotlight for poster */}
      <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id + "-spotlight"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <SpotlightEffect color={movie.glowColor} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{ background: "linear-gradient(90deg, rgba(2,4,8,1) 0%, rgba(2,4,8,0.9) 30%, rgba(2,4,8,0.3) 65%, transparent 100%)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
        style={{ height: "35%", background: "linear-gradient(to top, rgba(2,4,8,1) 0%, transparent 100%)" }}
      />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-screen-xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-0 items-center h-full pt-20">
          {/* LEFT: Movie Info */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center gap-6">
            {/* Label */}
            <motion.div
              key={movie.id + "-label"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="section-label">
                <span style={{ color: movie.glowColor }}>Featured Tonight</span>
              </div>
              <div className="flex items-center gap-1.5">
                {HERO_MOVIES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === activeIndex ? 24 : 6,
                      height: 6,
                      background: i === activeIndex ? movie.glowColor : "rgba(255,255,255,0.15)",
                      boxShadow: i === activeIndex ? `0 0 8px ${movie.glowColor}` : "none",
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Title */}
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id + "-title"}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              >
                <h1
                  className="text-white leading-none tracking-tight"
                  style={{
                    fontSize: "clamp(2.5rem, 6vw, 5rem)",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    textShadow: `0 0 60px rgba(${movie.glowRgb}, 0.3)`,
                  }}
                >
                  {movie.title}
                </h1>
                <p className="mt-2 italic" style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.95rem", fontFamily: "var(--font-body)" }}>
                  "{movie.tagline}"
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Genre chips + meta */}
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id + "-meta"}
                className="flex flex-col gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center gap-2 flex-wrap">
                  {movie.genre.map((g) => (
                    <span key={g} className="chip" style={{ color: movie.glowColor, borderColor: `${movie.glowColor}30` }}>
                      {g}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 flex-wrap">
                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <svg width="14" height="14" fill={movie.glowColor} viewBox="0 0 24 24">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                    <span className="font-bold text-white" style={{ fontFamily: "var(--font-heading)", fontSize: "0.95rem" }}>
                      {movie.rating}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem" }}>IMDb</span>
                  </div>
                  <div className="w-px h-4 bg-white/10" />
                  <div className="meta-stat">
                    <span className="label">Runtime</span>
                    <span className="value">{movie.runtime}</span>
                  </div>
                  <div className="w-px h-4 bg-white/10" />
                  <div className="meta-stat">
                    <span className="label">Year</span>
                    <span className="value">{movie.year}</span>
                  </div>
                  <div className="w-px h-4 bg-white/10" />
                  <div className="meta-stat">
                    <span className="label">Director</span>
                    <span className="value">{movie.director}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* AI Match Score */}
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id + "-score"}
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{ background: `rgba(${movie.glowRgb}, 0.05)`, border: `1px solid rgba(${movie.glowRgb}, 0.12)`, maxWidth: 380 }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <ScoreRing score={movie.matchScore} color={movie.glowColor} size={60} />
                <div>
                  <div className="text-white font-bold" style={{ fontFamily: "var(--font-heading)", fontSize: "0.85rem" }}>
                    AI Compatibility Score
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: 2 }}>
                    Based on your cinematic DNA profile
                  </div>
                  <div className="flex gap-2 mt-2">
                    {movie.moodTags.map((tag) => (
                      <span key={tag} style={{ fontSize: "0.65rem", padding: "2px 8px", borderRadius: 100, background: `rgba(${movie.glowRgb}, 0.15)`, color: movie.glowColor, fontFamily: "var(--font-heading)", fontWeight: 600, letterSpacing: "0.06em" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={movie.id + "-desc"}
                style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", lineHeight: 1.7, maxWidth: 440 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {movie.description}
              </motion.p>
            </AnimatePresence>

            {/* CTA Buttons */}
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id + "-cta"}
                className="flex items-center gap-3 flex-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
              >
                <button
                  className="btn-primary flex items-center gap-2"
                  style={{ background: `linear-gradient(135deg, ${movie.glowColor}, #7c3aed)` }}
                >
                  <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                  Watch Now
                </button>
                <button className="btn-ghost flex items-center gap-2">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="7" cy="7" r="6" />
                    <path d="M7 4v3l2 2" strokeLinecap="round" />
                  </svg>
                  More Info
                </button>
                <button
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <svg width="16" height="16" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2">
                    <path d="M12 3H5a2 2 0 0 0-2 2v14l7-3 7 3V5a2 2 0 0 0-2-2z" />
                  </svg>
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Accolades ticker */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem", letterSpacing: "0.06em", fontFamily: "var(--font-heading)" }}
            >
              🏆 {movie.accolades}
            </motion.div>
          </div>

          {/* RIGHT: Giant Poster */}
          <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 items-center justify-end h-full relative">
            <div className="relative" style={{ height: "85vh", width: "auto", maxWidth: "56vw" }}>
              {/* Poster glow base */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={movie.id + "-glow"}
                  className="absolute inset-0 rounded-2xl"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  style={{
                    background: `radial-gradient(ellipse 60% 80% at 50% 50%, rgba(${movie.glowRgb}, 0.25) 0%, transparent 70%)`,
                    filter: "blur(40px)",
                    transform: "scale(1.2)",
                  }}
                />
              </AnimatePresence>

              {/* Poster image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={movie.id + "-poster"}
                  className="relative h-full"
                  initial={{ opacity: 0, scale: 0.92, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.04, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  style={{ animation: "float-poster 6s ease-in-out infinite" }}
                >
                  {/* Poster frame */}
                  <div
                    className="h-full rounded-2xl overflow-hidden relative"
                    style={{
                      aspectRatio: "2/3",
                      boxShadow: `0 40px 120px rgba(0,0,0,0.9), 0 0 60px rgba(${movie.glowRgb}, 0.3), 0 0 120px rgba(${movie.glowRgb}, 0.1)`,
                      border: `1px solid rgba(${movie.glowRgb}, 0.15)`,
                    }}
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                      style={{ display: "block" }}
                      onError={(e) => { e.target.src = "/movies/placeholder.svg"; }}
                    />
                    {/* Poster overlay vignette */}
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(to bottom, transparent 60%, rgba(2,4,8,0.6) 100%), radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.3) 100%)` }}
                    />
                    {/* Corner shine */}
                    <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, rgba(${movie.glowRgb}, 0.4), transparent)` }} />
                  </div>

                  {/* Floating stats badge */}
                  <div
                    className="absolute -left-8 bottom-20 p-3 rounded-xl"
                    style={{ background: "rgba(2,4,8,0.9)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
                  >
                    <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>AI Score</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div style={{ fontSize: "1.4rem", fontWeight: 800, color: movie.glowColor, fontFamily: "var(--font-heading)", lineHeight: 1 }}>{movie.matchScore}%</div>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: movie.glowColor, boxShadow: `0 0 8px ${movie.glowColor}` }} />
                    </div>
                  </div>

                  {/* Rating badge */}
                  <div
                    className="absolute -right-4 top-12 p-3 rounded-xl"
                    style={{ background: "rgba(2,4,8,0.9)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
                  >
                    <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>IMDb</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <svg width="12" height="12" fill="#f59e0b" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
                      <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "white", fontFamily: "var(--font-heading)", lineHeight: 1 }}>{movie.rating}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>Scroll</span>
        <div className="w-px h-8" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)" }} />
      </motion.div>
    </section>
  );
}

// ─── MARQUEE TICKER ────────────────────────────────────────────────────────────
function CinemaTicker() {
  const items = ["Interstellar", "Blade Runner 2049", "Dune", "Inception", "Oppenheimer", "Arrival", "The Dark Knight", "Fight Club", "Parasite", "Tenet", "Whiplash", "Ex Machina"];

  return (
    <div className="relative py-4 overflow-hidden border-y" style={{ borderColor: "rgba(255,255,255,0.04)", background: "rgba(2,4,8,0.8)" }}>
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-4 flex-shrink-0">
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-heading)", fontWeight: 600 }}>
              {item}
            </span>
            <div className="w-1 h-1 rounded-full" style={{ background: "rgba(0,212,255,0.3)" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TRENDING CINEMATIC HORIZON (Auto-scroll carousel) ────────────────────────
function TrendingHorizon() {
  const trackRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate TRENDING for seamless infinite loop (need 3x for safety)
  const items = useMemo(() => [...TRENDING, ...TRENDING, ...TRENDING], []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Section header */}
      <div className="max-w-screen-xl mx-auto px-6 mb-10">
        <div className="flex items-end justify-between">
          <div>
            <div className="section-label mb-3">Cinematic Trending</div>
            <h2
              className="text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontFamily: "var(--font-heading)", fontWeight: 700, letterSpacing: "-0.03em" }}
            >
              Top 10 Right Now
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {/* Live indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.15)" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
              <span style={{ fontSize: "0.68rem", color: "rgba(34,197,94,0.8)", fontFamily: "var(--font-heading)", fontWeight: 600, letterSpacing: "0.1em" }}>LIVE</span>
            </div>
            <button className="btn-ghost hidden md:flex items-center gap-2" style={{ fontSize: "0.8rem" }}>
              View All
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 3 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Auto-scrolling carousel */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left fade */}
        <div className="absolute inset-y-0 left-0 w-24 pointer-events-none z-10" style={{ background: "linear-gradient(to right, rgba(2,4,8,1), transparent)" }} />
        {/* Right fade */}
        <div className="absolute inset-y-0 right-0 w-24 pointer-events-none z-10" style={{ background: "linear-gradient(to left, rgba(2,4,8,1), transparent)" }} />

        <div
          ref={trackRef}
          className="carousel-track"
          style={{
            animationDuration: "50s",
            animationPlayState: isPaused ? "paused" : "running",
            paddingLeft: 48,
            gap: 28,
          }}
        >
          {items.map((movie, index) => {
            const rank = (index % TRENDING.length) + 1;
            const isHov = hovered === `${movie.id}-${index}`;
            return (
              <div
                key={`${movie.id}-${index}`}
                className="relative flex-shrink-0"
                style={{ width: "clamp(180px, 18vw, 240px)" }}
                onMouseEnter={() => setHovered(`${movie.id}-${index}`)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Rank number */}
                <div
                  className="absolute select-none pointer-events-none"
                  style={{
                    fontSize: "clamp(60px, 10vw, 110px)",
                    fontWeight: 900,
                    fontFamily: "var(--font-heading)",
                    lineHeight: 1,
                    bottom: 6,
                    left: -18,
                    zIndex: 20,
                    color: "transparent",
                    WebkitTextStroke: "2px rgba(255,255,255,0.07)",
                    letterSpacing: "-0.05em",
                  }}
                >
                  {rank}
                </div>

                {/* Poster card */}
                <motion.div
                  className="relative rounded-xl overflow-hidden cursor-pointer"
                  style={{
                    aspectRatio: "2/3",
                    border: isHov ? `1px solid rgba(${movie.glowRgb}, 0.25)` : "1px solid rgba(255,255,255,0.06)",
                    boxShadow: isHov
                      ? `0 24px 60px rgba(0,0,0,0.8), 0 0 30px rgba(${movie.glowRgb}, 0.2)`
                      : "0 12px 40px rgba(0,0,0,0.5)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  animate={isHov ? { scale: 1.06, y: -8 } : { scale: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { e.target.src = "/movies/placeholder.svg"; }}
                  />

                  {/* Gradient */}
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(2,4,8,0.95) 0%, rgba(2,4,8,0.3) 45%, transparent 70%)" }} />

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      {movie.genre.slice(0, 1).map((g) => (
                        <span key={g} style={{ fontSize: "0.58rem", padding: "2px 7px", borderRadius: 100, background: `rgba(${movie.glowRgb}, 0.15)`, color: movie.glowColor, fontFamily: "var(--font-heading)", fontWeight: 600, letterSpacing: "0.06em" }}>
                          {g}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-white font-bold" style={{ fontSize: "0.82rem", fontFamily: "var(--font-heading)", lineHeight: 1.2 }}>
                      {movie.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <svg width="10" height="10" fill="#f59e0b" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
                      <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-heading)" }}>{movie.rating}</span>
                      <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.65rem" }}>•</span>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.68rem" }}>{movie.year}</span>
                    </div>
                  </div>

                  {/* Hover inset glow */}
                  <AnimatePresence>
                    {isHov && (
                      <motion.div
                        className="absolute inset-0 rounded-xl pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ boxShadow: `inset 0 0 50px rgba(${movie.glowRgb}, 0.12)` }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Top-right rank badge */}
                  <div
                    className="absolute top-3 right-3 flex items-center justify-center rounded-lg"
                    style={{ width: 28, height: 28, background: "rgba(2,4,8,0.8)", border: `1px solid rgba(${movie.glowRgb}, 0.2)`, backdropFilter: "blur(8px)" }}
                  >
                    <span style={{ fontSize: "0.6rem", fontWeight: 700, color: movie.glowColor, fontFamily: "var(--font-heading)" }}>#{rank}</span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── SPATIAL MOVIE WALL ────────────────────────────────────────────────────────
function SpatialMovieWall() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState(null);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  }, []);

  // Create spatial grid layout with depth
  const spatialMovies = useMemo(() => {
    const layout = [
      // Row 0 — front layer
      { movie: MOVIES[0], row: 0, col: 0, depth: 0, scale: 1 },
      { movie: MOVIES[1], row: 0, col: 1, depth: -1, scale: 0.97 },
      { movie: MOVIES[4], row: 0, col: 2, depth: 0, scale: 1 },
      { movie: MOVIES[2], row: 0, col: 3, depth: -2, scale: 0.94 },
      { movie: MOVIES[3], row: 0, col: 4, depth: -1, scale: 0.97 },
      // Row 1 — mid layer
      { movie: MOVIES[5], row: 1, col: 0, depth: -1, scale: 0.97 },
      { movie: MOVIES[6], row: 1, col: 1, depth: 0, scale: 1 },
      { movie: MOVIES[7], row: 1, col: 2, depth: -3, scale: 0.91 },
      { movie: MOVIES[8], row: 1, col: 3, depth: 0, scale: 1 },
      { movie: MOVIES[9], row: 1, col: 4, depth: -2, scale: 0.94 },
      // Row 2 — back layer
      { movie: MOVIES[10], row: 2, col: 0, depth: -2, scale: 0.94 },
      { movie: MOVIES[11], row: 2, col: 1, depth: -1, scale: 0.97 },
      { movie: MOVIES[12], row: 2, col: 2, depth: 0, scale: 1 },
      { movie: MOVIES[13], row: 2, col: 3, depth: -1, scale: 0.97 },
      { movie: MOVIES[14], row: 2, col: 4, depth: -3, scale: 0.91 },
    ];
    return layout;
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Section header */}
      <div className="max-w-screen-xl mx-auto px-6 mb-14 text-center">
        <div className="section-label justify-center mb-4">
          <span>Spatial Discovery</span>
        </div>
        <h2 className="text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "var(--font-heading)", fontWeight: 800, letterSpacing: "-0.04em" }}>
          Navigate the <span className="text-gradient-cyan">Movie Universe</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.95rem", maxWidth: 480, margin: "12px auto 0", lineHeight: 1.6 }}>
          Explore stories across depth and space. Every poster holds a world.
        </p>
      </div>

      {/* 3D Spatial Grid */}
      <div
        ref={containerRef}
        className="relative overflow-hidden"
        style={{ height: "clamp(500px, 70vh, 800px)", perspective: "1000px" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
      >
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.03) 0%, transparent 70%)" }} />

        {/* Spatial grid */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${mousePos.x * 8}deg) rotateX(${-mousePos.y * 5}deg)`,
            transition: "transform 0.3s ease-out",
          }}
        >
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: "repeat(5, clamp(120px, 13vw, 180px))", gridTemplateRows: "repeat(3, auto)", transformStyle: "preserve-3d" }}
          >
            {spatialMovies.map(({ movie, row, col, depth, scale }) => {
              const isHovered = hoveredId === movie.id;
              const baseZ = depth * 30;

              return (
                <motion.div
                  key={movie.id}
                  className="relative rounded-lg overflow-hidden cursor-pointer"
                  style={{
                    gridRow: row + 1,
                    gridColumn: col + 1,
                    aspectRatio: "2/3",
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${isHovered ? baseZ + 80 : baseZ}px) scale(${isHovered ? 1.1 : scale})`,
                    transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s ease, z-index 0s",
                    zIndex: isHovered ? 20 : 10 + depth,
                    boxShadow: isHovered
                      ? `0 30px 60px rgba(0,0,0,0.8), 0 0 30px rgba(${movie.glowRgb}, 0.3)`
                      : `0 ${(depth + 4) * 4}px ${(depth + 4) * 8}px rgba(0,0,0,${0.4 + Math.abs(depth) * 0.1})`,
                    filter: depth < -1 ? `brightness(${0.5 + depth * 0.08})` : "brightness(1)",
                    border: isHovered ? `1px solid rgba(${movie.glowRgb}, 0.3)` : "1px solid rgba(255,255,255,0.04)",
                  }}
                  onHoverStart={() => setHoveredId(movie.id)}
                  onHoverEnd={() => setHoveredId(null)}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { e.target.src = "/movies/placeholder.svg"; }}
                  />

                  {/* Depth overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, rgba(2,4,8,0.9) 0%, rgba(2,4,8,${Math.abs(depth) * 0.1}) 40%, transparent 70%)`,
                      opacity: isHovered ? 1 : 0.6,
                      transition: "opacity 0.3s",
                    }}
                  />

                  {/* Hover info */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 p-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "white", fontFamily: "var(--font-heading)", lineHeight: 1.2 }}>
                          {movie.title}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <svg width="10" height="10" fill="#f59e0b" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
                          <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-heading)" }}>{movie.rating}</span>
                          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.65rem" }}>•</span>
                          <span style={{ fontSize: "0.68rem", color: `rgba(${movie.glowRgb}, 0.9)`, fontFamily: "var(--font-heading)", fontWeight: 600 }}>{movie.matchScore}% match</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Match indicator dot */}
                  {isHovered && (
                    <div
                      className="absolute top-2 right-2 w-2 h-2 rounded-full"
                      style={{ background: movie.glowColor, boxShadow: `0 0 8px ${movie.glowColor}` }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Side fade gradients */}
        <div className="absolute inset-y-0 left-0 w-20 pointer-events-none" style={{ background: "linear-gradient(to right, rgba(2,4,8,1), transparent)" }} />
        <div className="absolute inset-y-0 right-0 w-20 pointer-events-none" style={{ background: "linear-gradient(to left, rgba(2,4,8,1), transparent)" }} />
        <div className="absolute inset-x-0 top-0 h-16 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(2,4,8,1), transparent)" }} />
        <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(2,4,8,1), transparent)" }} />
      </div>
    </section>
  );
}

// ─── AI DISCOVERY ENGINE ───────────────────────────────────────────────────────
function AIDiscoveryEngine() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchDone, setSearchDone] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  const moodFilters = [
    { label: "Mind-Bending", icon: "🧠", tag: "Mind-Bending" },
    { label: "Emotional", icon: "💫", tag: "Emotional" },
    { label: "Epic Sci-Fi", icon: "🚀", tag: "Sci-Fi" },
    { label: "Dark Thriller", icon: "🌑", tag: "Psychological" },
    { label: "Action", icon: "⚡", tag: "Action" },
    { label: "Philosophical", icon: "♾️", tag: "Philosophical" },
    { label: "Intense Drama", icon: "🎭", tag: "Intense" },
    { label: "Nostalgic", icon: "🎞️", tag: "Nostalgic" },
  ];

  const exampleQueries = [
    "I want a mind-bending sci-fi thriller",
    "Something emotionally devastating but beautiful",
    "Recommend visually stunning films",
    "Dark psychological drama",
    "Epic space adventure",
  ];

  const doSearch = useCallback((searchQuery) => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchDone(false);

    setTimeout(() => {
      const q = searchQuery.toLowerCase();
      const scored = MOVIES.map((m) => {
        let score = 0;
        if (m.title.toLowerCase().includes(q)) score += 5;
        m.genre.forEach((g) => { if (g.toLowerCase().includes(q)) score += 3; });
        m.moodTags.forEach((t) => { if (t.toLowerCase().includes(q)) score += 2; });
        if (m.description.toLowerCase().includes(q)) score += 1;
        if (q.includes("mind") || q.includes("bending") || q.includes("complex")) {
          if (m.moodTags.includes("Mind-Bending")) score += 4;
        }
        if (q.includes("emotional") || q.includes("devastating") || q.includes("beautiful")) {
          if (m.moodTags.includes("Emotional")) score += 4;
        }
        if (q.includes("sci-fi") || q.includes("space") || q.includes("science")) {
          if (m.genre.includes("Sci-Fi")) score += 4;
        }
        if (q.includes("dark") || q.includes("psychological") || q.includes("thriller")) {
          if (m.moodTags.includes("Psychological") || m.moodTags.includes("Dark")) score += 4;
        }
        if (q.includes("epic") || q.includes("stunning") || q.includes("visual")) {
          if (m.matchScore > 93) score += 3;
        }
        if (q.includes("action") || q.includes("intense")) {
          if (m.moodTags.includes("Action") || m.moodTags.includes("Intense")) score += 4;
        }
        return { ...m, relevance: score + m.matchScore * 0.1 };
      });
      const top = scored.sort((a, b) => b.relevance - a.relevance).slice(0, 6);
      setResults(top);
      setIsSearching(false);
      setSearchDone(true);
    }, 1200);
  }, []);

  const filterByMood = useCallback((tag) => {
    setActiveFilter(tag);
    setIsSearching(true);
    setSearchDone(false);
    setTimeout(() => {
      const filtered = MOVIES.filter((m) => m.moodTags.some((t) => t === tag) || m.genre.some((g) => g === tag));
      setResults(filtered.slice(0, 6));
      setIsSearching(false);
      setSearchDone(true);
    }, 800);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(124, 58, 237, 0.05) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 space-grid" style={{ opacity: 0.5 }} />
      </div>

      <div className="max-w-screen-xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label justify-center mb-4">
            <span style={{ color: "#7c3aed" }}>Neural Discovery Engine</span>
          </div>
          <h2 className="text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "var(--font-heading)", fontWeight: 800, letterSpacing: "-0.04em" }}>
            Describe What You <span className="text-gradient-cyan">Feel</span> Like Watching
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.95rem", maxWidth: 520, margin: "12px auto 0", lineHeight: 1.7 }}>
            Our AI understands mood, emotion, visual style, and narrative complexity. Not just genre.
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          className="max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="relative">
            {/* AI indicator */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00d4ff, #7c3aed)" }}>
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="white" strokeWidth="2" strokeLinejoin="round" fill="white" opacity="0.8" />
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="w-px h-5" style={{ background: "rgba(255,255,255,0.08)" }} />
            </div>

            <input
              className="ai-input"
              style={{ padding: "18px 120px 18px 72px", fontSize: "1rem" }}
              placeholder="I want something mind-bending and visually stunning..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && doSearch(query)}
            />

            <button
              onClick={() => doSearch(query)}
              disabled={isSearching || !query.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 btn-primary"
              style={{ padding: "10px 20px", fontSize: "0.8rem", opacity: (!query.trim() || isSearching) ? 0.5 : 1 }}
            >
              {isSearching ? (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Searching
                </div>
              ) : "Discover"}
            </button>
          </div>

          {/* Example queries */}
          <div className="flex flex-wrap gap-2 mt-3 justify-center">
            {exampleQueries.map((eq) => (
              <button
                key={eq}
                onClick={() => { setQuery(eq); doSearch(eq); }}
                style={{
                  fontSize: "0.72rem",
                  padding: "5px 12px",
                  borderRadius: 100,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { e.target.style.borderColor = "rgba(0,212,255,0.3)"; e.target.style.color = "rgba(0,212,255,0.8)"; }}
                onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.07)"; e.target.style.color = "rgba(255,255,255,0.4)"; }}
              >
                {eq}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Mood filter chips */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {moodFilters.map((f) => (
            <button
              key={f.label}
              onClick={() => filterByMood(f.tag)}
              className="chip"
              style={{
                background: activeFilter === f.tag ? "rgba(0,212,255,0.1)" : "rgba(255,255,255,0.03)",
                borderColor: activeFilter === f.tag ? "rgba(0,212,255,0.3)" : "rgba(255,255,255,0.07)",
                color: activeFilter === f.tag ? "#00d4ff" : "rgba(255,255,255,0.45)",
                padding: "8px 16px",
                fontSize: "0.78rem",
              }}
            >
              {f.icon} {f.label}
            </button>
          ))}
        </motion.div>

        {/* Searching animation */}
        <AnimatePresence>
          {isSearching && (
            <motion.div
              className="flex flex-col items-center gap-4 py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-500 animate-spin" />
                <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-violet-500 animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.7s" }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#00d4ff" opacity="0.8" />
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#00d4ff" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", fontFamily: "var(--font-heading)" }}>
                Analyzing your cinematic DNA...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results grid */}
        <AnimatePresence>
          {searchDone && results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="cin-line" />
                <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-heading)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {results.length} films matched your profile
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {results.map((movie, i) => (
                  <motion.div
                    key={movie.id}
                    className="movie-card"
                    initial={{ opacity: 0, y: 30, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    style={{ background: "#050b14" }}
                  >
                    {/* Poster */}
                    <div className="relative" style={{ aspectRatio: "2/3" }}>
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => { e.target.src = "/movies/placeholder.svg"; }}
                      />
                      <div className="card-overlay" />
                      <div className="card-info">
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "white", fontFamily: "var(--font-heading)", lineHeight: 1.2 }}>{movie.title}</div>
                        <div className="flex items-center gap-1 mt-1.5">
                          <svg width="10" height="10" fill="#f59e0b" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
                          <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-heading)" }}>{movie.rating}</span>
                        </div>
                        <div style={{ fontSize: "0.65rem", color: movie.glowColor, fontFamily: "var(--font-heading)", fontWeight: 700, marginTop: 4 }}>
                          {Math.round(movie.relevance)}% match
                        </div>
                      </div>
                    </div>

                    {/* Match indicator */}
                    <div
                      className="absolute top-2 right-2 px-2 py-1 rounded-lg"
                      style={{ background: "rgba(2,4,8,0.8)", border: `1px solid rgba(${movie.glowRgb}, 0.3)`, backdropFilter: "blur(8px)" }}
                    >
                      <span style={{ fontSize: "0.6rem", fontWeight: 700, color: movie.glowColor, fontFamily: "var(--font-heading)" }}>
                        {movie.matchScore}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── FULL MOVIE CATALOG ────────────────────────────────────────────────────────
function MovieCatalog() {
  const [activeGenre, setActiveGenre] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);
  const genres = ["All", "Sci-Fi", "Thriller", "Drama", "Action", "Mystery"];

  const filtered = useMemo(() => {
    if (activeGenre === "All") return MOVIES;
    return MOVIES.filter((m) => m.genre.includes(activeGenre));
  }, [activeGenre]);

  return (
    <section className="py-20 relative">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="section-label mb-3">Complete Collection</div>
            <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontFamily: "var(--font-heading)", fontWeight: 700, letterSpacing: "-0.03em" }}>
              Curated Cinema
            </h2>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setActiveGenre(g)}
                className="chip"
                style={{
                  background: activeGenre === g ? "rgba(0,212,255,0.12)" : "rgba(255,255,255,0.03)",
                  borderColor: activeGenre === g ? "rgba(0,212,255,0.35)" : "rgba(255,255,255,0.07)",
                  color: activeGenre === g ? "#00d4ff" : "rgba(255,255,255,0.45)",
                  padding: "8px 18px",
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filtered.map((movie, i) => {
            const isHovered = hoveredId === movie.id;
            return (
              <TiltCard
                key={movie.id}
                glowRgb={movie.glowRgb}
                intensity={0.6}
                className="relative rounded-xl overflow-hidden cursor-pointer"
                style={{
                  aspectRatio: "2/3",
                  background: "#050b14",
                  opacity: 0,
                  animation: `fadeSlideIn 0.5s ease forwards`,
                  animationDelay: `${i * 0.03}s`
                }}
              >
                <div 
                  className="w-full h-full relative"
                  onMouseEnter={() => setHoveredId(movie.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { e.target.src = "/movies/placeholder.svg"; }}
                  />

                  {/* Persistent cinematic gradient layer */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-300" 
                    style={{ 
                      background: "linear-gradient(to top, rgba(2,4,8,0.95) 0%, rgba(2,4,8,0.5) 40%, transparent 80%)",
                      opacity: isHovered ? 0 : 1
                    }} 
                  />

                  {/* Hover interactive overlay */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-300" 
                    style={{ 
                      background: "linear-gradient(to top, rgba(2,4,8,1) 0%, rgba(2,4,8,0.85) 60%, transparent 100%)",
                      opacity: isHovered ? 1 : 0
                    }} 
                  />

                  {/* Info Panel overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 z-10 flex flex-col justify-end" style={{ minHeight: "60%" }}>
                    {/* Default state details */}
                    <div className="transition-all duration-300 transform" style={{ opacity: isHovered ? 0 : 1, transform: isHovered ? "translateY(10px)" : "translateY(0)" }}>
                      <h3 className="text-white font-bold mb-1" style={{ fontSize: "0.85rem", fontFamily: "var(--font-heading)", lineHeight: 1.2 }}>
                        {movie.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: "0.65rem", color: `rgba(${movie.glowRgb}, 0.9)`, fontFamily: "var(--font-heading)", fontWeight: 600 }}>
                          {movie.matchScore}% Match
                        </span>
                        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.6rem" }}>•</span>
                        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.68rem" }}>{movie.year}</span>
                      </div>
                    </div>

                    {/* Hover state details */}
                    <div className="absolute inset-x-0 bottom-0 p-4 transition-all duration-300 transform flex flex-col" style={{ opacity: isHovered ? 1 : 0, transform: isHovered ? "translateY(0)" : "translateY(15px)", pointerEvents: isHovered ? "auto" : "none" }}>
                      <h3 className="text-white font-bold mb-1" style={{ fontSize: "0.9rem", fontFamily: "var(--font-heading)", lineHeight: 1.2 }}>
                        {movie.title}
                      </h3>
                      <div className="flex items-center gap-1.5 mb-3">
                        <svg width="10" height="10" fill="#f59e0b" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-heading)" }}>{movie.rating}</span>
                        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.65rem" }}>•</span>
                        <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.4)" }}>{movie.year}</span>
                      </div>

                      {/* Micro-ratings bars */}
                      <div className="flex flex-col gap-2">
                        {Object.entries(movie.aiAnalysis).slice(0, 2).map(([label, val]) => (
                          <div key={label}>
                            <div className="flex justify-between items-center" style={{ marginBottom: 2 }}>
                              <span style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>{label}</span>
                              <span style={{ fontSize: "0.58rem", fontWeight: 700, color: movie.glowColor, fontFamily: "var(--font-heading)" }}>{val}</span>
                            </div>
                            <div style={{ height: 2, background: "rgba(255,255,255,0.06)", borderRadius: 9999, overflow: "hidden" }}>
                              <div style={{ height: "100%", width: `${val}%`, background: `linear-gradient(90deg, ${movie.glowColor}, #7c3aed)`, borderRadius: 9999 }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Match Indicator Score Badge */}
                  <div
                    className="absolute top-3 right-3 flex items-center justify-center rounded-lg z-10"
                    style={{ width: 34, height: 34, background: "rgba(2,4,8,0.8)", border: `1px solid rgba(${movie.glowRgb}, 0.25)`, backdropFilter: "blur(8px)" }}
                  >
                    <span style={{ fontSize: "0.62rem", fontWeight: 800, color: movie.glowColor, fontFamily: "var(--font-heading)" }}>
                      {movie.matchScore}
                    </span>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── DEEP ANALYSIS PANEL ───────────────────────────────────────────────────────
function DeepAnalysisPanel() {
  const [activeMovie, setActiveMovie] = useState(MOVIES[0]);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent, rgba(5,11,20,0.5), transparent)" }} />

      <div className="max-w-screen-xl mx-auto px-6 relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label justify-center mb-4">
            <span style={{ color: "#7c3aed" }}>Volumetric DNA</span>
          </div>
          <h2 className="text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "var(--font-heading)", fontWeight: 800, letterSpacing: "-0.04em" }}>
            Cognitive DNA Analysis
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.95rem", maxWidth: 480, margin: "12px auto 0", lineHeight: 1.6 }}>
            Deconstruct story beats, atmospheric depth, and visual complexity of premium masterpieces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: movie selector */}
          <div className="lg:col-span-4 flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-2">
            {MOVIES.slice(0, 8).map((m) => {
              const active = activeMovie.id === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => setActiveMovie(m)}
                  className="flex items-center gap-4 p-3.5 rounded-xl cursor-pointer transition-all duration-300"
                  style={{
                    background: active ? "rgba(255,255,255,0.03)" : "transparent",
                    border: active ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
                  }}
                >
                  <div className="w-10 h-14 rounded-lg overflow-hidden flex-shrink-0" style={{ border: active ? `1px solid ${m.glowColor}` : "1px solid rgba(255,255,255,0.08)" }}>
                    <img src={m.poster} alt={m.title} className="w-full h-full object-cover" onError={(e) => { e.target.src = "/movies/placeholder.svg"; }} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm" style={{ fontFamily: "var(--font-heading)" }}>{m.title}</h3>
                    <p style={{ fontSize: "0.72rem", color: active ? m.glowColor : "rgba(255,255,255,0.3)", marginTop: 2, fontWeight: 500 }}>{m.year} • {m.genre[0]}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel: DNA readout */}
          <div className="lg:col-span-8 p-8 rounded-2xl relative overflow-hidden" style={{ background: "rgba(8,15,28,0.4)", border: "1px solid rgba(255,255,255,0.05)", backdropFilter: "blur(20px)" }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(circle at 100% 0%, rgba(${activeMovie.glowRgb}, 0.08) 0%, transparent 60%)` }} />

            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
              <div className="w-44 rounded-xl overflow-hidden flex-shrink-0" style={{ border: `1px solid rgba(${activeMovie.glowRgb}, 0.2)`, boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 30px rgba(${activeMovie.glowRgb}, 0.15)` }}>
                <img src={activeMovie.poster} alt={activeMovie.title} className="w-full h-full object-cover" onError={(e) => { e.target.src = "/movies/placeholder.svg"; }} />
              </div>

              <div className="flex-1">
                <span style={{ fontSize: "0.68rem", fontWeight: 700, color: activeMovie.glowColor, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>
                  Neural Mapping Readout
                </span>
                <h3 className="text-white font-bold text-2xl mt-1 mb-2" style={{ fontFamily: "var(--font-heading)" }}>{activeMovie.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{activeMovie.description}</p>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  {Object.entries(activeMovie.aiAnalysis).map(([label, val]) => (
                    <AnalysisBar key={label} label={label} value={val} color={activeMovie.glowColor} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── STATS BAR ────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { label: "Films Analyzed", value: "50K+", icon: "🎬" },
    { label: "AI Predictions", value: "98.7%", icon: "🧠" },
    { label: "User Matches", value: "2.4M", icon: "✨" },
    { label: "New Daily", value: "247", icon: "🔮" },
  ];

  return (
    <div className="relative py-12 overflow-hidden" style={{ background: "rgba(5,11,20,0.6)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center text-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span style={{ fontSize: "1.5rem" }}>{stat.icon}</span>
              <div className="text-gradient-cyan" style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontFamily: "var(--font-heading)", fontWeight: 800, lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-heading)" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-20 relative overflow-hidden" style={{ background: "#010204", borderTop: "1px solid rgba(255,255,255,0.03)" }}>
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00d4ff, #7c3aed)" }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="3" fill="white" opacity="0.9" />
                </svg>
              </div>
              <span className="font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                Stream<span style={{ color: "#00d4ff" }}>Sphere</span>
              </span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.82rem", lineHeight: 1.6 }}>
              The world's first cognitive cinematic companion. Navigate stories. Not just movies.
            </p>
          </div>

          {[
            { title: "Platform", links: ["Discover", "Trending", "Collections", "My Sphere"] },
            { title: "Intelligence", links: ["AI Engine", "Cinematic DNA", "Mood Mapping", "Neural Match"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-heading)", marginBottom: 16 }}>
                {col.title}
              </div>
              <div className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <span key={link} className="nav-link" style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>
                    {link}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.75rem" }}>
            © 2026 StreamSphere AI. All rights reserved. Built for the future of cinema.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
            <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.25)" }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── LOGIN GATE PAGE ──────────────────────────────────────────────────────────
function LoginGate({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden" style={{ background: "radial-gradient(circle at center, #080f1c 0%, #020408 100%)" }}>
      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,212,255,0.06) 0%, transparent 60%)" }} />
      <div className="absolute inset-0 space-grid opacity-30" />
      <StarField count={100} />

      <motion.div
        className="w-full max-w-[420px] p-8 rounded-2xl relative z-10"
        style={{ background: "rgba(8, 15, 28, 0.7)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(30px)" }}
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg, #00d4ff, #7c3aed)", boxShadow: "0 0 24px rgba(0,212,255,0.4)" }}>
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" fill="white" opacity="0.9" />
              <path d="M8 1v2M8 13v2M1 8h2M13 8h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </svg>
          </div>
          <h2 className="text-white text-xl font-bold mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
            Stream<span style={{ color: "#00d4ff" }}>Sphere</span> AI
          </h2>
          <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.05em", uppercase: true }}>
            Futuristic Cinematic Operating System
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button className="auth-provider-btn" onClick={onLogin}>
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z" />
              <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.01c-.72.48-1.63.76-2.7.76-2.09 0-3.85-1.41-4.49-3.3H1.83v2.07A8 8 0 0 0 8.98 17z" />
              <path fill="#FBBC05" d="M4.49 10.51A4.8 4.8 0 0 1 4.24 9c0-.53.09-1.04.25-1.51V5.42H1.83A8 8 0 0 0 1 9c0 1.29.31 2.51.83 3.58l2.66-2.07z" />
              <path fill="#EA4335" d="M8.98 3.58c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.42L4.49 7.5C5.13 5.6 6.9 3.58 8.98 3.58z" />
            </svg>
            Continue with Google
          </button>
          <button className="auth-provider-btn" onClick={onLogin}>
            <svg width="18" height="18" viewBox="0 0 16 16" fill="rgba(255,255,255,0.8)">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Continue with GitHub
          </button>
        </div>

        <div className="auth-divider">
          <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-body)" }}>or enter email</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="ai-input"
            style={{ padding: "13px 16px", fontSize: "0.85rem" }}
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="ai-input"
            style={{ padding: "13px 16px", fontSize: "0.85rem" }}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <motion.button
            type="submit"
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            style={{ padding: "13px" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                Initializing...
              </>
            ) : "Enter Sandbox OS"}
          </motion.button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.72rem", color: "rgba(255,255,255,0.2)", marginTop: 20 }}>
          This is a simulated demo environment. Click submit or any social provider to enter.
        </p>
      </motion.div>
    </div>
  );
}

// ─── PARALLAX STAR LAYER ──────────────────────────────────────────────────────
function ParallaxStarLayer() {
  const layerRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!layerRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      layerRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0" style={{ overflow: "hidden" }}>
      <div ref={layerRef} className="parallax-stars absolute inset-0">
        <StarField count={90} />
      </div>
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authModal, setAuthModal] = useState(null); // null | 'signin' | 'signup'

  if (!isAuthenticated) {
    return <LoginGate onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <main className="relative" style={{ background: "#020408", minHeight: "100vh" }}>
      {/* Parallax star background */}
      <ParallaxStarLayer />

      {/* Sign-in modal */}
      <AnimatePresence>
        {authModal && (
          <SignInModal mode={authModal} onClose={() => setAuthModal(null)} />
        )}
      </AnimatePresence>

      <Navigation onAuthOpen={setAuthModal} />
      <CinematicHero />
      <CinemaTicker />
      <TrendingHorizon />
      <StatsBar />
      <SpatialMovieWall />
      <AIDiscoveryEngine />
      <DeepAnalysisPanel />
      <MovieCatalog />
      <Footer />
    </main>
  );
}
