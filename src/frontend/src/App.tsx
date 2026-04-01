import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { Switch } from "@/components/ui/switch";
import { useQueryClient } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  Loader2,
  LogOut,
  MessageCircle,
  Search,
  Share2,
  Shuffle,
  Star,
  Trash2,
  User,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { UMAIChat } from "./components/UMAIChat";
import { type Category, categoryMeta, lines } from "./data/lines";
import {
  type ManlyCategory,
  type ManlyEntry,
  manlyData,
  manlyMeta,
} from "./data/manlytalk";
import {
  type SavageCategory,
  type SavageEntry,
  savageData,
  savageMeta,
} from "./data/savage";
import { useInternetIdentity } from "./hooks/useInternetIdentity";

type Section = "home" | "flirt" | "savage" | "manly" | "chat";

type FavoriteItem = {
  id: string;
  section: "flirt" | "savage" | "manly";
  category: string;
  line: string;
};

type SearchResult = {
  section: "flirt" | "savage" | "manly";
  category: string;
  sectionLabel: string;
  categoryLabel: string;
  line: string;
  prompt?: string;
};

const FLIRT_CATS: Category[] = [
  "romantic",
  "love",
  "cute",
  "funny",
  "naughty",
  "cheesy",
  "witty",
  "bold",
];
const SAVAGE_CATS: SavageCategory[] = [
  "comebacks",
  "roasts",
  "shutdowns",
  "confidence",
  "cold",
];
const MANLY_CATS: ManlyCategory[] = [
  "school",
  "office",
  "meeting",
  "date",
  "gym",
  "street",
  "family",
  "conflict",
];

const SECTIONS = [
  {
    id: "flirt" as const,
    label: "Flirting Lines",
    emoji: "💋",
    desc: "Pickup lines, romantic openers & smooth talk",
    accentColor: "oklch(0.72 0.20 330)",
    borderColor: "oklch(0.72 0.20 330 / 0.5)",
    count: FLIRT_CATS.reduce((a, c) => a + (lines[c]?.length ?? 0), 0),
  },
  {
    id: "savage" as const,
    label: "Savage Replies",
    emoji: "🔥",
    desc: "Comebacks, roasts & ice-cold shutdowns",
    accentColor: "oklch(0.82 0.18 195)",
    borderColor: "oklch(0.82 0.18 195 / 0.5)",
    count: SAVAGE_CATS.reduce((a, c) => a + (savageData[c]?.length ?? 0), 0),
  },
  {
    id: "manly" as const,
    label: "Talk Like a Man",
    emoji: "👑",
    desc: "How to carry yourself at school, office, dates & more",
    accentColor: "oklch(0.68 0.22 290)",
    borderColor: "oklch(0.68 0.22 290 / 0.5)",
    count: MANLY_CATS.reduce((a, c) => a + (manlyData[c]?.length ?? 0), 0),
  },
];

function getFlirtLines(category: string): string[] {
  return lines[category as Category];
}

function getSavageEntries(category: string): SavageEntry[] {
  return savageData[category as SavageCategory];
}

function getManlyEntries(category: string): ManlyEntry[] {
  return manlyData[category as ManlyCategory];
}

function getItemCount(
  section: "flirt" | "savage" | "manly",
  category: string,
): number {
  if (section === "flirt") return getFlirtLines(category).length;
  if (section === "savage") return getSavageEntries(category).length;
  return getManlyEntries(category).length;
}

function getMeta(section: "flirt" | "savage" | "manly", category: string) {
  if (section === "flirt") return categoryMeta[category as Category];
  if (section === "savage") return savageMeta[category as SavageCategory];
  return manlyMeta[category as ManlyCategory];
}
function getDailyStartIndex(
  section: string,
  category: string,
  total: number,
): number {
  if (total === 0) return 0;
  const dayNum = Math.floor(Date.now() / 86400000);
  let hash = dayNum * 2654435761;
  for (let i = 0; i < section.length; i++)
    hash ^= section.charCodeAt(i) * (i + 1);
  for (let i = 0; i < category.length; i++)
    hash ^= category.charCodeAt(i) * (i + 7);
  return Math.abs(hash) % total;
}

// Particle component
function ParticleField() {
  const particles = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: `${(i * 4.1) % 100}%`,
        top: `${(i * 7.3) % 100}%`,
        duration: 6 + (i % 8),
        delay: -(i * 0.8),
        size: i % 3 === 0 ? 3 : i % 3 === 1 ? 2 : 1.5,
      })),
    [],
  );
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: `oklch(0.82 0.18 ${195 + (p.id % 3) * 45})`,
            animation: `particle ${p.duration}s linear ${p.delay}s infinite`,
            opacity: 0.5,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const { identity, login, clear, loginStatus, isInitializing } =
    useInternetIdentity();
  const queryClient = useQueryClient();

  const [section, setSection] = useState<Section>("home");
  const [activeCategory, setActiveCategory] = useState<string>("romantic");
  const [lineIndex, setLineIndex] = useState(0);
  const [shuffleMode, setShuffleMode] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [direction, setDirection] = useState(1);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showAIChat, setShowAIChat] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Streak system
  const [streak, setStreak] = useState(0);
  const [totalCopied, setTotalCopied] = useState(() =>
    Number(localStorage.getItem("alphaCopied") || 0),
  );

  useEffect(() => {
    const today = new Date().toDateString();
    const lastVisit = localStorage.getItem("alphaLastVisit");
    const storedStreak = Number(localStorage.getItem("alphaStreak") || 0);
    if (lastVisit === today) {
      setStreak(storedStreak);
    } else {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const newStreak =
        lastVisit === yesterday.toDateString() ? storedStreak + 1 : 1;
      setStreak(newStreak);
      localStorage.setItem("alphaStreak", String(newStreak));
      localStorage.setItem("alphaLastVisit", today);
    }
  }, []);

  // Daily line
  const getDailyPicks = useCallback(() => {
    const now = Date.now();
    const startOfYear = new Date(new Date().getFullYear(), 0, 0).getTime();
    const dayOfYear = Math.floor((now - startOfYear) / 86400000);

    const flirtPool: string[] = (
      [
        "romantic",
        "love",
        "cute",
        "funny",
        "naughty",
        "cheesy",
        "witty",
        "bold",
      ] as Category[]
    ).flatMap((c) => lines[c] ?? []);

    const savagePool: SavageEntry[] = (
      [
        "comebacks",
        "roasts",
        "shutdowns",
        "confidence",
        "cold",
      ] as SavageCategory[]
    ).flatMap((c) => savageData[c] ?? []);

    const manlyPool: ManlyEntry[] = (
      [
        "school",
        "office",
        "meeting",
        "date",
        "gym",
        "street",
        "family",
        "conflict",
      ] as ManlyCategory[]
    ).flatMap((c) => manlyData[c] ?? []);

    const flirtPick = flirtPool[(dayOfYear * 7) % flirtPool.length];
    const savagePick = savagePool[(dayOfYear * 11) % savagePool.length];
    const manlyPick = manlyPool[(dayOfYear * 13) % manlyPool.length];

    return { flirtPick, savagePick, manlyPick };
  }, []);

  const dailyPicks = useMemo(() => getDailyPicks(), [getDailyPicks]);

  const currentSection = section as "flirt" | "savage" | "manly";
  const totalItems =
    section !== "home" && section !== "chat"
      ? getItemCount(currentSection, activeCategory)
      : 0;

  const currentFlirtLine =
    section === "flirt" ? (getFlirtLines(activeCategory)[lineIndex] ?? "") : "";
  const currentSavageEntry =
    section === "savage"
      ? (getSavageEntries(activeCategory)[lineIndex] ?? null)
      : null;
  const currentManlyEntry =
    section === "manly"
      ? (getManlyEntries(activeCategory)[lineIndex] ?? null)
      : null;

  const currentReplyText =
    section === "flirt"
      ? currentFlirtLine
      : section === "savage"
        ? (currentSavageEntry?.reply ?? "")
        : (currentManlyEntry?.reply ?? "");

  const meta =
    section !== "home" && section !== "chat"
      ? getMeta(currentSection, activeCategory)
      : null;

  const isFavorited = favorites.some(
    (f) =>
      f.section === currentSection &&
      f.category === activeCategory &&
      f.line === currentReplyText,
  );

  const handleSectionSelect = (s: "flirt" | "savage" | "manly") => {
    setSection(s);
    let cat = "romantic";
    if (s === "savage") cat = "comebacks";
    else if (s === "manly") cat = "school";
    setActiveCategory(cat);
    const total = getItemCount(s, cat);
    setLineIndex(getDailyStartIndex(s, cat, total));
    setDirection(1);
  };

  const handleCategoryChange = (cat: string) => {
    if (cat === activeCategory) return;
    setDirection(1);
    setActiveCategory(cat);
    const total = getItemCount(section as "flirt" | "savage" | "manly", cat);
    setLineIndex(getDailyStartIndex(section, cat, total));
  };

  const getNextIndex = useCallback(() => {
    if (shuffleMode) {
      let idx = Math.floor(Math.random() * totalItems);
      if (idx === lineIndex && totalItems > 1) idx = (idx + 1) % totalItems;
      return idx;
    }
    return (lineIndex + 1) % totalItems;
  }, [shuffleMode, totalItems, lineIndex]);

  const handleNext = () => {
    setDirection(1);
    setLineIndex(getNextIndex());
  };
  const handlePrev = () => {
    setDirection(-1);
    setLineIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const haptic = () => {
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const handleCopy = async (text?: string) => {
    const toCopy = text ?? currentReplyText;
    await navigator.clipboard.writeText(toCopy);
    setCopied(true);
    haptic();
    const newCount = totalCopied + 1;
    setTotalCopied(newCount);
    localStorage.setItem("alphaCopied", String(newCount));
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async (text?: string) => {
    const toShare = text ?? currentReplyText;
    haptic();
    if (navigator.share) {
      try {
        await navigator.share({ title: "Alpha Lines", text: toShare });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(toShare);
      toast.success("Copied to clipboard!");
    }
  };

  const handleFavorite = () => {
    haptic();
    if (isFavorited) {
      setFavorites((prev) =>
        prev.filter(
          (f) =>
            !(
              f.section === currentSection &&
              f.category === activeCategory &&
              f.line === currentReplyText
            ),
        ),
      );
      toast("Removed from favorites");
    } else {
      setFavorites((prev) => [
        ...prev,
        {
          section: currentSection,
          category: activeCategory,
          line: currentReplyText,
          id: `${currentSection}-${activeCategory}-${lineIndex}-${Date.now()}`,
        },
      ]);
      toast.success("Added to favorites! ❤️");
    }
  };

  const removeFavorite = (id: string) =>
    setFavorites((prev) => prev.filter((f) => f.id !== id));

  // Search
  const runSearch = useCallback((query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const q = query.toLowerCase();
    const results: SearchResult[] = [];

    for (const cat of FLIRT_CATS) {
      const m = categoryMeta[cat];
      for (const line of lines[cat]) {
        if (line.toLowerCase().includes(q)) {
          results.push({
            section: "flirt",
            category: cat,
            sectionLabel: "Flirting Lines",
            categoryLabel: m.label,
            line,
          });
        }
      }
    }

    for (const cat of SAVAGE_CATS) {
      const m = savageMeta[cat];
      for (const entry of savageData[cat]) {
        if (
          entry.reply.toLowerCase().includes(q) ||
          entry.prompt.toLowerCase().includes(q)
        ) {
          results.push({
            section: "savage",
            category: cat,
            sectionLabel: "Savage Replies",
            categoryLabel: m.label,
            line: entry.reply,
            prompt: entry.prompt,
          });
        }
      }
    }

    for (const cat of MANLY_CATS) {
      const m = manlyMeta[cat];
      for (const entry of manlyData[cat]) {
        if (
          entry.reply.toLowerCase().includes(q) ||
          entry.prompt.toLowerCase().includes(q)
        ) {
          results.push({
            section: "manly",
            category: cat,
            sectionLabel: "Talk Like a Man",
            categoryLabel: m.label,
            line: entry.reply,
            prompt: entry.prompt,
          });
        }
      }
    }

    setSearchResults(results.slice(0, 50));
  }, []);

  // Touch swipe
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
    setTouchStartX(null);
  };

  const cats =
    section === "flirt"
      ? FLIRT_CATS
      : section === "savage"
        ? SAVAGE_CATS
        : MANLY_CATS;

  const handleLogout = () => {
    clear();
    queryClient.clear();
    toast("Logged out");
  };

  const progressPercent =
    totalItems > 0 ? ((lineIndex + 1) / totalItems) * 100 : 0;

  // Loading state
  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center neon-glow"
            style={{ background: "oklch(0.14 0.025 270)" }}
          >
            <Zap
              className="w-8 h-8"
              style={{ color: "oklch(0.82 0.18 195)" }}
            />
          </div>
          <Loader2
            className="w-8 h-8 animate-spin"
            style={{ color: "oklch(0.82 0.18 195)" }}
          />
        </div>
      </div>
    );
  }

  // Login screen
  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-background relative overflow-hidden">
        <Toaster position="top-center" />
        <div className="cyber-grid absolute inset-0" />
        <ParticleField />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-8 w-full max-w-sm relative z-10"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 4,
                ease: "easeInOut",
              }}
              className="w-24 h-24 rounded-3xl flex items-center justify-center neon-glow"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.18 0.04 195), oklch(0.20 0.05 290))",
                border: "2px solid oklch(0.82 0.18 195 / 0.5)",
              }}
            >
              <span className="text-5xl">⚡</span>
            </motion.div>
            <div className="text-center">
              <h1 className="text-5xl font-bold tracking-tight">
                <span className="neon-text-cyan">ALPHA</span>
                <span
                  style={{
                    color: "oklch(0.68 0.22 290)",
                    marginLeft: "0.25rem",
                  }}
                >
                  LINES
                </span>
              </h1>
              <p
                className="mt-2 text-sm"
                style={{ color: "oklch(0.55 0.03 270)" }}
              >
                Flirting · Savage Replies · Talk Like a Man
              </p>
            </div>
          </div>

          <div className="w-full rounded-2xl p-7 flex flex-col gap-5 glass-card animate-neon-border">
            <div className="text-center">
              <h2 className="text-white font-bold text-xl mb-1">
                Access the Grid
              </h2>
              <p style={{ color: "oklch(0.55 0.03 270)" }} className="text-sm">
                Secure identity login required
              </p>
            </div>

            <Button
              onClick={login}
              disabled={loginStatus === "logging-in"}
              data-ocid="login.primary_button"
              className="w-full font-bold text-base py-6 rounded-xl transition-all shimmer-btn border-0"
            >
              {loginStatus === "logging-in" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Connecting...
                </>
              ) : (
                <>
                  <User className="w-5 h-5 mr-2" />
                  Login with Internet Identity
                </>
              )}
            </Button>

            <p
              className="text-center text-xs"
              style={{ color: "oklch(0.45 0.03 270)" }}
            >
              🔒 Zero-knowledge auth · No passwords · No email
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      <Toaster position="top-center" />
      <div className="cyber-grid fixed inset-0 pointer-events-none z-0" />
      <ParticleField />

      {/* Header */}
      <header
        className="sticky top-0 z-40 w-full border-b"
        style={{
          background: "oklch(0.10 0.02 270 / 0.92)",
          backdropFilter: "blur(16px)",
          borderColor: "oklch(0.82 0.18 195 / 0.2)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            className="flex items-center gap-2 shrink-0 hover:opacity-80 transition-opacity"
            onClick={() => {
              setSection("home");
              setShowAIChat(false);
            }}
          >
            <Zap
              className="w-6 h-6"
              style={{ color: "oklch(0.82 0.18 195)" }}
            />
            <span className="font-bold text-lg tracking-widest neon-text-cyan">
              ALPHA LINES
            </span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            {/* Streak badge */}
            {streak > 0 && (
              <div
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold"
                style={{
                  background: "oklch(0.18 0.04 50 / 0.8)",
                  border: "1px solid oklch(0.72 0.20 50 / 0.5)",
                  color: "oklch(0.85 0.18 50)",
                }}
              >
                🔥 {streak}d
              </div>
            )}

            {/* Search */}
            <button
              type="button"
              onClick={() => {
                setShowSearch(true);
                setTimeout(() => searchInputRef.current?.focus(), 100);
              }}
              data-ocid="search.button"
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all hover:scale-110"
              style={{
                background: "oklch(0.18 0.025 270)",
                border: "1px solid oklch(0.82 0.18 195 / 0.3)",
                color: "oklch(0.82 0.18 195)",
              }}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Favorites */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  data-ocid="favorites.open_modal_button"
                  className="relative flex items-center justify-center w-9 h-9 rounded-full transition-all hover:scale-110"
                  style={{
                    background: "oklch(0.18 0.025 270)",
                    border: "1px solid oklch(0.72 0.20 330 / 0.3)",
                    color: "oklch(0.72 0.20 330)",
                  }}
                >
                  <Heart className="w-4 h-4" />
                  {favorites.length > 0 && (
                    <span
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold"
                      style={{
                        background: "oklch(0.72 0.20 330)",
                        color: "oklch(0.08 0.02 270)",
                      }}
                    >
                      {favorites.length > 9 ? "9+" : favorites.length}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md"
                style={{
                  background: "oklch(0.12 0.02 270)",
                  borderColor: "oklch(0.72 0.20 330 / 0.3)",
                }}
              >
                <SheetHeader>
                  <SheetTitle
                    className="flex items-center gap-2 font-bold"
                    style={{ color: "oklch(0.72 0.20 330)" }}
                  >
                    <Heart className="w-5 h-5" />
                    Saved Lines
                    {favorites.length > 0 && (
                      <Badge
                        style={{
                          background: "oklch(0.72 0.20 330)",
                          color: "oklch(0.08 0.02 270)",
                        }}
                      >
                        {favorites.length}
                      </Badge>
                    )}
                  </SheetTitle>
                </SheetHeader>
                {favorites.length === 0 ? (
                  <div
                    className="flex flex-col items-center justify-center h-48 gap-3"
                    data-ocid="favorites.empty_state"
                    style={{ color: "oklch(0.45 0.03 270)" }}
                  >
                    <Heart className="w-12 h-12 opacity-20" />
                    <p className="text-sm">No favorites yet. Start saving!</p>
                  </div>
                ) : (
                  <ScrollArea className="h-[calc(100vh-8rem)] mt-4 pr-2">
                    <div className="flex flex-col gap-3">
                      {favorites.map((fav, i) => {
                        const m = getMeta(fav.section, fav.category);
                        return (
                          <motion.div
                            key={fav.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="flex items-start gap-3 p-3 rounded-xl"
                            style={{
                              background: "oklch(0.16 0.025 270)",
                              border: "1px solid oklch(0.72 0.20 330 / 0.2)",
                            }}
                            data-ocid={`favorites.item.${i + 1}`}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 mb-1">
                                <span className="text-xs">{m.emoji}</span>
                                <span
                                  className="text-xs font-bold uppercase px-1.5 py-0.5 rounded-full"
                                  style={{
                                    background: "oklch(0.72 0.20 330 / 0.15)",
                                    color: "oklch(0.72 0.20 330)",
                                  }}
                                >
                                  {m.label}
                                </span>
                              </div>
                              <p
                                className="text-sm leading-relaxed"
                                style={{ color: "oklch(0.88 0.01 270)" }}
                              >
                                {fav.line}
                              </p>
                            </div>
                            <button
                              type="button"
                              className="shrink-0 p-1.5 rounded-lg transition-colors hover:opacity-80"
                              style={{ color: "oklch(0.62 0.22 25)" }}
                              onClick={() => removeFavorite(fav.id)}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                )}
              </SheetContent>
            </Sheet>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="auth.button"
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all hover:scale-110"
              style={{
                background: "oklch(0.18 0.025 270)",
                border: "1px solid oklch(0.62 0.22 25 / 0.3)",
                color: "oklch(0.62 0.22 25)",
              }}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col"
            style={{ background: "oklch(0.08 0.02 270 / 0.97)" }}
            data-ocid="search.modal"
          >
            <div
              className="w-full p-4 flex items-center gap-3"
              style={{ borderBottom: "1px solid oklch(0.82 0.18 195 / 0.2)" }}
            >
              <div
                className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl"
                style={{
                  background: "oklch(0.16 0.025 270)",
                  border: "1px solid oklch(0.82 0.18 195 / 0.4)",
                }}
              >
                <Search
                  className="w-5 h-5 shrink-0"
                  style={{ color: "oklch(0.82 0.18 195)" }}
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search lines, replies, situations..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    runSearch(e.target.value);
                  }}
                  className="flex-1 bg-transparent outline-none text-base"
                  style={{ color: "oklch(0.92 0.01 270)" }}
                  data-ocid="search.input"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery("");
                  setSearchResults([]);
                }}
                data-ocid="search.close_button"
                className="flex items-center justify-center w-10 h-10 rounded-xl transition-all hover:opacity-80"
                style={{
                  background: "oklch(0.18 0.025 270)",
                  color: "oklch(0.55 0.03 270)",
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ScrollArea className="flex-1 px-4 py-4">
              {searchQuery && searchResults.length === 0 && (
                <div
                  className="flex flex-col items-center justify-center py-20 gap-3"
                  data-ocid="search.empty_state"
                  style={{ color: "oklch(0.45 0.03 270)" }}
                >
                  <Search className="w-12 h-12 opacity-20" />
                  <p>No results for &ldquo;{searchQuery}&rdquo;</p>
                </div>
              )}
              {!searchQuery && (
                <div
                  className="flex flex-col items-center justify-center py-20 gap-3"
                  style={{ color: "oklch(0.45 0.03 270)" }}
                >
                  <Search className="w-12 h-12 opacity-20" />
                  <p>Start typing to search across all lines</p>
                </div>
              )}
              <div className="flex flex-col gap-3 max-w-2xl mx-auto">
                {searchResults.map((r, i) => (
                  <motion.div
                    key={`${r.section}-${r.category}-${i}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="p-4 rounded-xl"
                    style={{
                      background: "oklch(0.14 0.025 270)",
                      border: "1px solid oklch(0.82 0.18 195 / 0.15)",
                    }}
                    data-ocid={`search.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-xs font-bold uppercase px-2 py-0.5 rounded-full"
                        style={{
                          background: "oklch(0.82 0.18 195 / 0.15)",
                          color: "oklch(0.82 0.18 195)",
                        }}
                      >
                        {r.sectionLabel}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: "oklch(0.55 0.03 270)" }}
                      >
                        {r.categoryLabel}
                      </span>
                    </div>
                    {r.prompt && (
                      <p
                        className="text-sm italic mb-1"
                        style={{ color: "oklch(0.55 0.03 270)" }}
                      >
                        &ldquo;{r.prompt}&rdquo;
                      </p>
                    )}
                    <p
                      className="text-base font-medium"
                      style={{ color: "oklch(0.92 0.01 270)" }}
                    >
                      {r.line}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() => handleCopy(r.line)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.82 0.18 195 / 0.15)",
                          color: "oklch(0.82 0.18 195)",
                          border: "1px solid oklch(0.82 0.18 195 / 0.3)",
                        }}
                        data-ocid={`search.copy_button.${i + 1}`}
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShare(r.line)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.72 0.20 330 / 0.15)",
                          color: "oklch(0.72 0.20 330)",
                          border: "1px solid oklch(0.72 0.20 330 / 0.3)",
                        }}
                        data-ocid={`search.share_button.${i + 1}`}
                      >
                        <Share2 className="w-3 h-3" /> Share
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* HOME SCREEN */}
        {section === "home" && !showAIChat && (
          <motion.main
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1 relative z-10 px-4 py-8"
          >
            <div className="w-full max-w-3xl mx-auto flex flex-col gap-6">
              {/* Hero title */}
              <div className="text-center py-4">
                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-6xl font-bold tracking-tight mb-3"
                >
                  <span className="neon-text-cyan">ALPHA</span>{" "}
                  <span style={{ color: "oklch(0.68 0.22 290)" }}>LINES</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{ color: "oklch(0.55 0.03 270)" }}
                  className="text-base"
                >
                  Your ultimate social edge system
                </motion.p>
              </div>

              {/* Stats bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center gap-3 flex-wrap"
              >
                {[
                  { icon: "📋", label: `${totalCopied} Copied` },
                  { icon: "❤️", label: `${favorites.length} Saved` },
                  { icon: "🔥", label: `${streak} Day Streak` },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                    style={{
                      background: "oklch(0.16 0.025 270 / 0.8)",
                      border: "1px solid oklch(0.82 0.18 195 / 0.2)",
                      color: "oklch(0.82 0.18 195)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <span>{stat.icon}</span>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </motion.div>

              {/* Daily Line */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {/* Daily Picks Header */}
                <div className="flex items-center gap-2 mb-4">
                  <Star
                    className="w-4 h-4"
                    style={{ color: "oklch(0.82 0.18 195)" }}
                  />
                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: "oklch(0.82 0.18 195)" }}
                  >
                    Daily Picks
                  </span>
                  <span
                    className="ml-auto text-xs"
                    style={{ color: "oklch(0.45 0.03 270)" }}
                  >
                    {new Date().toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Flirt Pick */}
                  <div
                    className="rounded-xl p-4 flex flex-col gap-3"
                    style={{
                      background: "oklch(0.14 0.03 330 / 0.5)",
                      border: "1px solid oklch(0.72 0.20 330 / 0.35)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">💋</span>
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: "oklch(0.72 0.20 330)" }}
                      >
                        Flirting Line
                      </span>
                    </div>
                    <p
                      className="text-sm font-semibold leading-relaxed italic flex-1"
                      style={{ color: "oklch(0.92 0.01 270)" }}
                    >
                      &ldquo;{dailyPicks.flirtPick}&rdquo;
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(dailyPicks.flirtPick)}
                        data-ocid="daily.flirt.copy_button"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.72 0.20 330 / 0.15)",
                          color: "oklch(0.72 0.20 330)",
                          border: "1px solid oklch(0.72 0.20 330 / 0.3)",
                        }}
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShare(dailyPicks.flirtPick)}
                        data-ocid="daily.flirt.share_button"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.72 0.20 330 / 0.10)",
                          color: "oklch(0.72 0.20 330)",
                          border: "1px solid oklch(0.72 0.20 330 / 0.2)",
                        }}
                      >
                        <Share2 className="w-3 h-3" /> Share
                      </button>
                    </div>
                  </div>
                  {/* Savage Pick */}
                  <div
                    className="rounded-xl p-4 flex flex-col gap-3"
                    style={{
                      background: "oklch(0.14 0.03 195 / 0.5)",
                      border: "1px solid oklch(0.82 0.18 195 / 0.35)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">🔥</span>
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: "oklch(0.82 0.18 195)" }}
                      >
                        Savage Comeback
                      </span>
                    </div>
                    <p
                      className="text-xs mb-1"
                      style={{ color: "oklch(0.55 0.04 270)" }}
                    >
                      {dailyPicks.savagePick.prompt}
                    </p>
                    <p
                      className="text-sm font-bold leading-relaxed flex-1"
                      style={{ color: "oklch(0.92 0.01 270)" }}
                    >
                      &ldquo;{dailyPicks.savagePick.reply}&rdquo;
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(dailyPicks.savagePick.reply)}
                        data-ocid="daily.savage.copy_button"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.82 0.18 195 / 0.15)",
                          color: "oklch(0.82 0.18 195)",
                          border: "1px solid oklch(0.82 0.18 195 / 0.3)",
                        }}
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShare(dailyPicks.savagePick.reply)}
                        data-ocid="daily.savage.share_button"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.82 0.18 195 / 0.10)",
                          color: "oklch(0.82 0.18 195)",
                          border: "1px solid oklch(0.82 0.18 195 / 0.2)",
                        }}
                      >
                        <Share2 className="w-3 h-3" /> Share
                      </button>
                    </div>
                  </div>
                  {/* Manly Pick */}
                  <div
                    className="rounded-xl p-4 flex flex-col gap-3"
                    style={{
                      background: "oklch(0.14 0.03 290 / 0.5)",
                      border: "1px solid oklch(0.68 0.22 290 / 0.35)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">👑</span>
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: "oklch(0.68 0.22 290)" }}
                      >
                        Talk Like a Man
                      </span>
                    </div>
                    <p
                      className="text-xs mb-1"
                      style={{ color: "oklch(0.55 0.04 270)" }}
                    >
                      {dailyPicks.manlyPick.prompt}
                    </p>
                    <p
                      className="text-sm font-bold leading-relaxed flex-1"
                      style={{ color: "oklch(0.92 0.01 270)" }}
                    >
                      &ldquo;{dailyPicks.manlyPick.reply}&rdquo;
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(dailyPicks.manlyPick.reply)}
                        data-ocid="daily.manly.copy_button"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.68 0.22 290 / 0.15)",
                          color: "oklch(0.68 0.22 290)",
                          border: "1px solid oklch(0.68 0.22 290 / 0.3)",
                        }}
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShare(dailyPicks.manlyPick.reply)}
                        data-ocid="daily.manly.share_button"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                        style={{
                          background: "oklch(0.68 0.22 290 / 0.10)",
                          color: "oklch(0.68 0.22 290)",
                          border: "1px solid oklch(0.68 0.22 290 / 0.2)",
                        }}
                      >
                        <Share2 className="w-3 h-3" /> Share
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Section cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SECTIONS.map((s, i) => (
                  <motion.button
                    key={s.id}
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.03, y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSectionSelect(s.id)}
                    data-ocid={`home.${s.id}.button`}
                    className="flex flex-col items-center gap-4 p-6 rounded-2xl text-center cursor-pointer glass-card"
                    style={{
                      borderColor: s.borderColor,
                    }}
                  >
                    <motion.span
                      className="text-5xl"
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 4,
                        delay: i * 1.2,
                        ease: "easeInOut",
                      }}
                    >
                      {s.emoji}
                    </motion.span>
                    <div className="flex flex-col gap-1.5">
                      <h3
                        className="text-lg font-bold"
                        style={{ color: s.accentColor }}
                      >
                        {s.label}
                      </h3>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.55 0.03 270)" }}
                      >
                        {s.desc}
                      </p>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: s.accentColor.replace(")", " / 0.15)"),
                        color: s.accentColor,
                        border: `1px solid ${s.borderColor}`,
                      }}
                    >
                      {s.count}+ lines
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* AI Chat CTA */}
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAIChat(true)}
                data-ocid="home.chat.button"
                className="w-full py-5 rounded-2xl shimmer-btn font-bold text-lg flex items-center justify-center gap-3 border-0"
              >
                <MessageCircle className="w-6 h-6" />
                Chat with Umesh Mishra 🤖
              </motion.button>
            </div>
          </motion.main>
        )}

        {/* AI CHAT SCREEN */}
        {showAIChat && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col relative z-10"
          >
            <div className="max-w-3xl mx-auto w-full px-4 pt-4 pb-2">
              <button
                type="button"
                onClick={() => setShowAIChat(false)}
                className="flex items-center gap-1.5 text-sm transition-colors hover:opacity-80 mb-4"
                style={{ color: "oklch(0.82 0.18 195)" }}
                data-ocid="chat.back_button"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Home
              </button>
            </div>
            <div className="flex-1">
              <UMAIChat />
            </div>
          </motion.div>
        )}

        {/* CONTENT SCREEN */}
        {section !== "home" && !showAIChat && (
          <motion.div
            key={section}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col relative z-10"
          >
            {/* Category tabs bar */}
            <div
              className="sticky top-16 z-30"
              style={{
                background: "oklch(0.10 0.02 270 / 0.92)",
                backdropFilter: "blur(16px)",
                borderBottom: "1px solid oklch(0.82 0.18 195 / 0.15)",
              }}
            >
              <div className="max-w-5xl mx-auto px-4 py-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSection("home")}
                  data-ocid="content.back_button"
                  className="flex items-center gap-1 text-sm shrink-0 transition-colors hover:opacity-80"
                  style={{ color: "oklch(0.82 0.18 195)" }}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back</span>
                </button>
                <div className="overflow-x-auto flex gap-2 no-scrollbar">
                  {(cats as string[]).map((cat) => {
                    const m = getMeta(currentSection, cat);
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        data-ocid={`content.${cat}.tab`}
                        className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                          isActive ? "shimmer-btn border-0" : ""
                        }`}
                        style={
                          !isActive
                            ? {
                                background: "oklch(0.16 0.025 270)",
                                border: "1px solid oklch(0.82 0.18 195 / 0.25)",
                                color: "oklch(0.65 0.04 270)",
                              }
                            : undefined
                        }
                      >
                        <span>{m.emoji}</span>
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
              <div className="w-full max-w-xl mx-auto flex flex-col gap-5">
                {/* Shuffle toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shuffle
                      className="w-4 h-4"
                      style={{ color: "oklch(0.68 0.22 290)" }}
                    />
                    <Label
                      htmlFor="shuffle"
                      className="text-sm font-medium cursor-pointer"
                      style={{ color: "oklch(0.65 0.04 270)" }}
                    >
                      Shuffle Mode
                    </Label>
                    <Switch
                      id="shuffle"
                      checked={shuffleMode}
                      onCheckedChange={setShuffleMode}
                    />
                  </div>
                  <span
                    className="text-sm"
                    style={{ color: "oklch(0.45 0.03 270)" }}
                  >
                    {lineIndex + 1} / {totalItems}
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  className="w-full h-1 rounded-full overflow-hidden"
                  style={{ background: "oklch(0.18 0.02 270)" }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, oklch(0.82 0.18 195), oklch(0.68 0.22 290))",
                    }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Line card */}
                <div
                  className="relative overflow-hidden"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${activeCategory}-${lineIndex}`}
                      initial={{ opacity: 0, x: direction * 60 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -60 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="rounded-2xl p-6 md:p-8 glass-card animate-neon-border"
                    >
                      {meta && (
                        <div className="flex justify-center mb-4">
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
                            style={{
                              background: "oklch(0.82 0.18 195 / 0.12)",
                              color: "oklch(0.82 0.18 195)",
                              border: "1px solid oklch(0.82 0.18 195 / 0.25)",
                            }}
                          >
                            <span>{meta.emoji}</span>
                            {meta.label}
                          </span>
                        </div>
                      )}

                      {/* Flirt */}
                      {currentSection === "flirt" && (
                        <blockquote
                          className="text-xl md:text-2xl font-semibold leading-relaxed mb-6 text-center"
                          style={{ color: "oklch(0.92 0.01 270)" }}
                        >
                          &ldquo;{currentFlirtLine}&rdquo;
                        </blockquote>
                      )}

                      {/* Savage / Manly */}
                      {(currentSection === "savage" ||
                        currentSection === "manly") && (
                        <div className="flex flex-col gap-0 mb-6 rounded-xl overflow-hidden">
                          <div
                            style={{
                              background: "oklch(0.16 0.03 195 / 0.5)",
                              borderBottom:
                                "1px solid oklch(0.82 0.18 195 / 0.2)",
                            }}
                            className="px-5 py-4"
                          >
                            <p
                              className="text-xs font-bold uppercase tracking-widest mb-1.5"
                              style={{ color: "oklch(0.55 0.04 195)" }}
                            >
                              {currentSection === "savage"
                                ? "They said:"
                                : "Situation:"}
                            </p>
                            <p
                              className="text-base italic leading-relaxed"
                              style={{ color: "oklch(0.72 0.04 270)" }}
                            >
                              &ldquo;
                              {currentSection === "savage"
                                ? (currentSavageEntry?.prompt ?? "")
                                : (currentManlyEntry?.prompt ?? "")}
                              &rdquo;
                            </p>
                          </div>
                          <div
                            style={{
                              background: "oklch(0.14 0.025 270)",
                            }}
                            className="px-5 py-4"
                          >
                            <p
                              className="text-xs font-bold uppercase tracking-widest mb-1.5"
                              style={{ color: "oklch(0.82 0.18 195)" }}
                            >
                              {currentSection === "savage"
                                ? "Your reply:"
                                : "How to respond:"}
                            </p>
                            <p
                              className="text-lg md:text-xl font-bold leading-relaxed"
                              style={{ color: "oklch(0.92 0.01 270)" }}
                            >
                              &ldquo;
                              {currentSection === "savage"
                                ? (currentSavageEntry?.reply ?? "")
                                : (currentManlyEntry?.reply ?? "")}
                              &rdquo;
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Action row */}
                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleShare()}
                          data-ocid="content.share_button"
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                          style={{
                            background: "oklch(0.72 0.20 330 / 0.15)",
                            color: "oklch(0.72 0.20 330)",
                            border: "1px solid oklch(0.72 0.20 330 / 0.4)",
                          }}
                        >
                          <Share2 className="w-4 h-4" /> Share
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy()}
                          data-ocid="content.copy_button"
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                          style={{
                            background: copied
                              ? "oklch(0.55 0.20 145 / 0.15)"
                              : "oklch(0.82 0.18 195 / 0.15)",
                            color: copied
                              ? "oklch(0.75 0.20 145)"
                              : "oklch(0.82 0.18 195)",
                            border: copied
                              ? "1px solid oklch(0.55 0.20 145 / 0.4)"
                              : "1px solid oklch(0.82 0.18 195 / 0.4)",
                          }}
                        >
                          <Copy className="w-4 h-4" />
                          {copied ? "Copied!" : "Copy"}
                        </button>

                        <button
                          type="button"
                          onClick={handleFavorite}
                          data-ocid="content.favorite_button"
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                          style={{
                            background: isFavorited
                              ? "oklch(0.62 0.22 25 / 0.2)"
                              : "oklch(0.62 0.22 25 / 0.1)",
                            color: isFavorited
                              ? "oklch(0.72 0.22 25)"
                              : "oklch(0.55 0.03 270)",
                            border: isFavorited
                              ? "1px solid oklch(0.62 0.22 25 / 0.5)"
                              : "1px solid oklch(0.35 0.03 270)",
                          }}
                        >
                          <Heart
                            className="w-4 h-4"
                            style={{
                              fill: isFavorited ? "currentColor" : "none",
                            }}
                          />
                          {isFavorited ? "Saved" : "Save"}
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Prev / Next */}
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    data-ocid="content.pagination_prev"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                    style={{
                      background: "oklch(0.16 0.025 270)",
                      border: "1px solid oklch(0.82 0.18 195 / 0.25)",
                      color: "oklch(0.82 0.18 195)",
                    }}
                  >
                    <ChevronLeft className="w-4 h-4" /> Prev
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const rnd = Math.floor(Math.random() * totalItems);
                      setLineIndex(rnd);
                    }}
                    data-ocid="content.shuffle_button"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
                    style={{
                      background: "oklch(0.68 0.22 290 / 0.15)",
                      border: "1px solid oklch(0.68 0.22 290 / 0.4)",
                      color: "oklch(0.68 0.22 290)",
                    }}
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    data-ocid="content.pagination_next"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-80 shimmer-btn border-0"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Category grid (desktop) */}
                <div className="hidden md:grid grid-cols-4 gap-2 mt-2">
                  {(cats as string[]).map((cat) => {
                    const m = getMeta(currentSection, cat);
                    const isActive = activeCategory === cat;
                    return (
                      <motion.button
                        type="button"
                        key={cat}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleCategoryChange(cat)}
                        data-ocid={`content.grid.${cat}.button`}
                        className="flex flex-col items-center gap-1 p-3 rounded-xl text-sm font-medium transition-all duration-200"
                        style={
                          isActive
                            ? {
                                background: "oklch(0.82 0.18 195 / 0.15)",
                                border: "1px solid oklch(0.82 0.18 195 / 0.5)",
                                color: "oklch(0.82 0.18 195)",
                              }
                            : {
                                background: "oklch(0.14 0.025 270)",
                                border: "1px solid oklch(0.22 0.04 270)",
                                color: "oklch(0.55 0.03 270)",
                              }
                        }
                      >
                        <span className="text-lg">{m.emoji}</span>
                        <span className="text-xs">{m.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search FAB */}
      {section === "home" && !showAIChat && (
        <motion.button
          type="button"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setShowSearch(true);
            setTimeout(() => searchInputRef.current?.focus(), 100);
          }}
          data-ocid="home.search_fab.button"
          className="fixed bottom-8 right-6 z-30 w-14 h-14 rounded-full flex items-center justify-center neon-glow"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.82 0.18 195), oklch(0.68 0.22 290))",
            color: "oklch(0.08 0.02 270)",
          }}
        >
          <Search className="w-6 h-6" />
        </motion.button>
      )}

      {/* Footer */}
      <footer
        className="py-6 text-center text-xs relative z-10"
        style={{
          borderTop: "1px solid oklch(0.82 0.18 195 / 0.1)",
          color: "oklch(0.35 0.03 270)",
        }}
      >
        © {new Date().getFullYear()} Alpha Lines · Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "oklch(0.82 0.18 195)" }}
          className="hover:underline"
        >
          caffeine.ai
        </a>
        {" · "}
        <button
          type="button"
          onClick={() => setShowPrivacy(true)}
          data-ocid="privacy.open_modal_button"
          className="hover:underline opacity-60 hover:opacity-100 transition-opacity"
          style={{ color: "oklch(0.82 0.18 195)" }}
        >
          Privacy Policy
        </button>
        <span
          className="block mt-1.5 text-xs"
          style={{ color: "oklch(0.65 0.14 165 / 0.7)" }}
        >
          🔒 Secured · Internet Identity · CSP Protected
        </span>
      </footer>

      {/* Privacy Policy Modal */}
      <Dialog open={showPrivacy} onOpenChange={setShowPrivacy}>
        <DialogContent
          data-ocid="privacy.dialog"
          className="max-w-lg max-h-[80vh] overflow-y-auto border border-cyan-500/20 bg-zinc-900/95 backdrop-blur-xl text-zinc-200"
          style={{ boxShadow: "0 0 40px oklch(0.82 0.18 195 / 0.15)" }}
        >
          <DialogHeader>
            <DialogTitle
              className="text-lg font-bold tracking-wide"
              style={{ color: "oklch(0.82 0.18 195)" }}
            >
              Privacy Policy
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300 mt-2">
            <p className="text-xs text-zinc-500">
              Effective Date: January 1, 2024
            </p>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">
                1. Data We Collect
              </h3>
              <p>
                Alpha Lines does not store any personal data beyond your active
                session. We do not collect names, email addresses, phone
                numbers, or any identifying information.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">
                2. Authentication
              </h3>
              <p>
                Authentication is handled exclusively by{" "}
                <span className="text-cyan-400">Internet Identity</span> — a
                decentralized, cryptographic identity system on the Internet
                Computer blockchain. No passwords are stored anywhere. Your
                identity is tied to your device&apos;s biometrics or security
                key only.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">3. Cookies</h3>
              <p>
                We do not use tracking or advertising cookies. Session
                management uses minimal browser storage required for Internet
                Identity authentication only.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">
                4. Third-Party Sharing
              </h3>
              <p>
                We do not sell, trade, or share your data with any third
                parties. No external analytics, advertising, or data broker
                services are integrated into this app.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">
                5. API Keys & External Services
              </h3>
              <p>
                No API keys or external services have access to your personal
                data. All AI responses are generated locally within the app
                without transmitting your queries to external servers.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">6. Security</h3>
              <p>
                This app is served over HTTPS and protected by Cloudflare&apos;s
                security infrastructure, including DDoS protection, web
                application firewall (WAF), and bot mitigation. All data is
                encrypted in transit.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">
                7. Your Rights
              </h3>
              <p>
                Since we do not store personal data, there is nothing to delete
                or export. You may revoke your Internet Identity anchor at any
                time through the Internet Identity service.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-zinc-100 mb-1">8. Contact</h3>
              <p>
                Questions or concerns? Reach us at{" "}
                <a
                  href="mailto:support@alphalines.app"
                  className="text-cyan-400 hover:underline"
                >
                  support@alphalines.app
                </a>
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
