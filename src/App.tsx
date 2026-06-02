import React, { useState, useEffect } from "react";
import { 
  Activity, 
  Tv, 
  Brain, 
  User, 
  Shield, 
  Search, 
  Bell, 
  TrendingUp, 
  Map, 
  Sliders, 
  Plus, 
  Trash2, 
  UserX, 
  UserCheck, 
  BookOpen, 
  Send, 
  CheckCircle, 
  AlertTriangle,
  Lightbulb,
  FileCode,
  Flame,
  Award,
  Lock,
  LogOut,
  HelpCircle,
  Copy,
  Layers,
  Sparkles,
  RefreshCw,
  Settings,
  X
} from "lucide-react";
import { LiveMatch, GeminiPrediction, AdminUser, ActiveNotification, CodeDeliverable } from "./types";
import { FLUTTER_DELIVERABLES, BACKEND_DELIVERABLES, ACADEMIC_DOCS } from "./deliverables";

const TRANSLATIONS = {
  english: {
    dashboardTitle: "SportVision",
    activeMatches: "Tactical Match Center",
    searchPlaceholder: "Search teams, leagues, players...",
    subTextMatches: "Select any match below to analyze lineups, stats, expected goals, and AI-powered recommendations.",
    spotlightTitle: "Tactical Player Spotlights & Radar",
    spotlightSub: "Comparing statistics, metrics, radar coordinates and positional heatmap layers built from historical models.",
    fantasyTitle: "Predictive Fantasy Coaching & Assistant",
    fantasySub: "Generative Google Gemini AI analytics recommendation engines calculated against live sports data stream matrices.",
    sourceTitle: "Flutter & Python Sourced Deliverables",
    sourceSub: "Access mobile application source code elements, architectural slides, and viva preparation sheets.",
    adminTitle: "Management Admin Control Dashboard",
    adminSub: "Dynamic security clearances, session tokens audit, and remote mock matches data feeding simulation.",
    winRate: "Win Probability Breakdown",
    tacticalInsight: "Deep Tactical Analysis Matrix",
    keyBattle: "Decisive Matchup Battle",
    fantasyRecommDoc: "AI Dream Squad Guidance",
    keyChronicle: "Key Moments & Match Timeline Chronicle",
    matchDetails: "Telemetry Arena Venue Metadata",
    playingEleven: "Active Sourced Squad Profiles",
    captain: "CAPTAIN SELECTION",
    differentialPick: "DIFFERENTIAL OPTION",
    riskVerdict: "TACTICAL RISK MATRIX",
    lastDeliverable: "Package Files",
    runs: "Runs",
    overs: "Overs",
    wickets: "Wickets",
    target: "Target",
    cricketLiveDetails: "Innings Score Telemetry",
    currentPartnership: "Active Batting Partnership",
    squadRoster: "Complete Team Squad Registries",
    settingsTitle: "SportVision Preference Suite",
    settingsSub: "Configure your favorite teams and granular push notifications settings below.",
    favesHeading: "Favorite Teams Select",
    alertCategoriesHeading: "Granular Notification Toggles",
    saveSettingsBtn: "Save Real-Time Preferences",
    simulateAlertsHeader: "Interactive Alert Testing Suite",
    goalsLabel: "Goal / Wicket Alerts",
    matchStartLabel: "Match Kickoff Alerts",
    lineupLabel: "Squad Lineup Releases"
  },
  tanglish: {
    dashboardTitle: "SportVision Gethu AI ⚡",
    activeMatches: "Namma Live Match Semma Center 🏏⚽",
    searchPlaceholder: "Match, team, player, ground-nu edhaachum thedunga...",
    subTextMatches: "Kezha iruka match-a select panninga! Lineups, score-u, xG, apram AI super predictions-lam paakalaam.",
    spotlightTitle: "Namma Hero Spotlight (Radar Stats) ⭐",
    spotlightSub: "Player oda gethu stats, pass rate, tackle, apram positional heatmap-lam paathu mass pannunga.",
    fantasyTitle: "AI Gethu Fantasy Dream Teams & Coaching Tips 🤝",
    fantasySub: "Google Gemini AI oda semma logic predictions-a vechu Dream 11 team-la asathunga. Ivanga play sariya irukum!",
    sourceTitle: "Flutter & Python Sourced Code-u Setup 📦",
    sourceSub: "Sourced files setup full-ah keezha pathukonga. Presentation slides, Viva questions full setup ready.",
    adminTitle: "Super Admin Vera Level Powers Panel 👑",
    adminSub: "Security clearance pass-u, team roles management, mock matches live triggers - full control namma kaila.",
    winRate: "Yaaru Jeika Chance Adhigam? (Win Probability)",
    tacticalInsight: "Pitch Strategy & Tactics (Graund-la Strategy Enna?)",
    keyBattle: "Maranamana Face-off (Iniku Ivanga Rendu Peru Kula Thaan Sanda!)",
    fantasyRecommDoc: "AI Recommendation: Dream Squad Captain details",
    keyChronicle: "Match Timeline: Oru Oru ball-kum active score updates",
    matchDetails: "Stadium details apram Umpire details",
    playingEleven: "Kalaithurakki Play panra full Team Members (Sema Squad!)",
    captain: "BEST CAPTAIN CHOICE 👑",
    differentialPick: "SECRET TRUMP CARD PLAYER 🎯",
    riskVerdict: "RISK LEVEL / SAVY ANALYSIS ⚠️",
    lastDeliverable: "Sourced Files",
    runs: "Runs-u",
    overs: "Overs-u",
    wickets: "Wickets-u",
    target: "Target-u",
    cricketLiveDetails: "Ipo batting match live scores",
    currentPartnership: "Ivanga rendupor pitch-la aadura partnership",
    squadRoster: "India & Opponent Ultimate Squad (Roster)",
    settingsTitle: "Semma Settings Suite ⚙️",
    settingsSub: "Namma favorite teams choose panni, granular notification settings toggle pannunga.",
    favesHeading: "Namma Favorite Teams Select",
    alertCategoriesHeading: "Granular Notification Toggles (Oru Oru Team-kum)",
    saveSettingsBtn: "Real-Time-ah Preference Save Pannu!",
    simulateAlertsHeader: "Semma Fast Test-u (Interactive Alert Testing)",
    goalsLabel: "Goal-u / Wicket Alerts ⚽🏏",
    matchStartLabel: "Match Aarambam Alerts ⏳",
    lineupLabel: "Playing 11 Team Release News 📋"
  }
};

interface TeamNotificationSetting {
  team: string;
  isFavorite: boolean;
  goalAlerts: boolean;
  matchStart: boolean;
  lineupNews: boolean;
}

const DEFAULT_SETTINGS: TeamNotificationSetting[] = [
  { team: "Arsenal", isFavorite: true, goalAlerts: true, matchStart: true, lineupNews: true },
  { team: "Chelsea", isFavorite: false, goalAlerts: false, matchStart: false, lineupNews: false },
  { team: "Real Madrid", isFavorite: true, goalAlerts: true, matchStart: true, lineupNews: false },
  { team: "Barcelona", isFavorite: false, goalAlerts: false, matchStart: false, lineupNews: false },
  { team: "India", isFavorite: true, goalAlerts: true, matchStart: true, lineupNews: true },
  { team: "Pakistan", isFavorite: false, goalAlerts: false, matchStart: false, lineupNews: false },
  { team: "Australia", isFavorite: false, goalAlerts: false, matchStart: false, lineupNews: false }
];

export default function App() {
  // Navigation & View State
  const [activeTab, setActiveTab] = useState<"matches" | "players" | "fantasy" | "deliverables" | "admin">("matches");
  
  // Custom settings modal states
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [teamSettings, setTeamSettings] = useState<TeamNotificationSetting[]>(() => {
    const saved = localStorage.getItem("sportvision_team_settings_v2");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
    return DEFAULT_SETTINGS;
  });

  // Custom language switcher state (english | tanglish)
  const [language, setLanguage] = useState<"english" | "tanglish">("english");
  // Sport filter state
  const [selectedSport, setSelectedSport] = useState<"all" | "football" | "cricket">("all");
  
  const t = (key: keyof typeof TRANSLATIONS.english): string => {
    return (TRANSLATIONS[language] as any)[key] || TRANSLATIONS.english[key];
  };
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [userEmail, setUserEmail] = useState<string>("tharunb8830@gmail.com");
  const [authRole, setAuthRole] = useState<string>("Super Admin");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [showForgotModal, setShowForgotModal] = useState(false);

  // Live Match and Ingestion Data Feed
  const [matches, setMatches] = useState<LiveMatch[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<LiveMatch | null>(null);
  const [loadingMatches, setLoadingMatches] = useState(true);

  // Search queries
  const [searchQuery, setSearchQuery] = useState("");

  // AI predictions results cache
  const [aiAnalysis, setAiAnalysis] = useState<GeminiPrediction | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Live triggered alerts & notification stack
  const [notifications, setNotifications] = useState<ActiveNotification[]>([
    {
      id: "init-1",
      title: "Platform Calibrated",
      message: "Connected to SportVision AI analytical live telemetry server on port 3000.",
      time: "15:02",
      category: "general"
    },
    {
      id: "init-2",
      title: "Lineup Confirmed",
      message: "Bukayo Saka and Martin Ødegaard confirmed starting in London derby.",
      time: "15:00",
      category: "lineup"
    }
  ]);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Admin users state (fetched from node server database, fallback synced locally)
  const [adminsList, setAdminsList] = useState<AdminUser[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminRole, setNewAdminRole] = useState("Coach / Tactical Analyst");

  // Selected sub-tab within academic deliverables
  const [deliverableCategory, setDeliverableCategory] = useState<"flutter" | "backend" | "viva" | "slides" | "deploy">("flutter");
  const [currentCodeFile, setCurrentCodeFile] = useState<CodeDeliverable | null>(null);
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  // Selected Player for Spotlights
  const [selectedPlayerType, setSelectedPlayerType] = useState< "home" | "away" >("home");
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState<number>(7); // Martin Ødegaard default

  // Core initialization & API sync
  useEffect(() => {
    fetchMatches();
    fetchAdminUsers();
  }, []);

  // Sync selected match state when matches list changes
  useEffect(() => {
    if (matches.length > 0) {
      if (!selectedMatch) {
        setSelectedMatch(matches[0]);
      } else {
        const updated = matches.find(m => m.id === selectedMatch.id);
        if (updated) setSelectedMatch(updated);
      }
    }
  }, [matches]);

  // Read code payload default configuration
  useEffect(() => {
    if (FLUTTER_DELIVERABLES.length > 0) {
      setCurrentCodeFile(FLUTTER_DELIVERABLES[0]);
    }
  }, []);

  const fetchMatches = async () => {
    setLoadingMatches(true);
    try {
      const response = await fetch("/api/matches");
      if (response.ok) {
        const data = await response.json();
        setMatches(data);
      }
    } catch (err) {
      console.error("Failed to fetch live score match feed:", err);
    } finally {
      setLoadingMatches(false);
    }
  };

  const fetchAdminUsers = async () => {
    try {
      const response = await fetch("/api/admin/users");
      if (response.ok) {
        const data = await response.json();
        setAdminsList(data);
      }
    } catch (err) {
      console.error("Failed to sync database admin registries:", err);
    }
  };

  const executeAiAnalysis = async (match: LiveMatch) => {
    setLoadingAi(true);
    setAiAnalysis(null);
    try {
      const response = await fetch("/api/ai/analyse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          homeTeam: match.homeTeam,
          awayTeam: match.awayTeam,
          homeScore: match.homeScore,
          awayScore: match.awayScore,
          league: match.league,
          stats: {
            possession: match.possession,
            xg: match.xg,
            shots: match.shots,
            shotsOnTarget: match.shotsOnTarget,
            passes: match.passes
          },
          type: "full"
        })
      });

      if (response.ok) {
        const results = await response.json();
        setAiAnalysis(results);
        
        // Push notification of evaluation complete
        pushNotification(
          "AI Model Recalibrated",
          `SportVision cognitive forecasting completed for ${match.homeTeam} vs ${match.awayTeam}. Expected Goals calculated.`,
          "general"
        );
      }
    } catch (err) {
      console.error("Predictive models are recovering:", err);
    } finally {
      setLoadingAi(false);
    }
  };

  // Run initial analysis automatically when selection shifts
  useEffect(() => {
    if (selectedMatch) {
      executeAiAnalysis(selectedMatch);
    }
  }, [selectedMatch?.id]);

  const getAssociatedTeam = (title: string, message: string): string | null => {
    const combined = `${title} ${message}`.toLowerCase();
    if (combined.includes("arsenal")) return "Arsenal";
    if (combined.includes("chelsea")) return "Chelsea";
    if (combined.includes("real madrid") || combined.includes("madrid")) return "Real Madrid";
    if (combined.includes("barcelona") || combined.includes("barca")) return "Barcelona";
    if (combined.includes("india") || combined.includes("ind ")) return "India";
    if (combined.includes("pakistan") || combined.includes("pak ")) return "Pakistan";
    if (combined.includes("australia") || combined.includes("aus ")) return "Australia";
    return null;
  };

  const triggerSpecificMockNotification = (title: string, message: string, category: string, team: string) => {
    const setting = teamSettings.find(s => s.team === team);
    if (!setting || !setting.isFavorite) {
      pushNotification(
        "Alert Suppressed 🚫",
        language === "tanglish"
          ? `${team} namma favorite teams checklist-la illa. Preference ignored.`
          : `${team} is not in your favorite teams list. Alert suppressed.`,
        "injury",
        true
      );
      return;
    }

    if (category === "goal" && !setting.goalAlerts) {
      pushNotification(
        "Alert Suppressed 🚫",
        language === "tanglish"
          ? `${team} goals alert settings silent mod-la iruku. Suppression active.`
          : `Goal / Wicket alerts are disabled for ${team} in settings.`,
        "injury",
        true
      );
      return;
    }

    if (category === "start" && !setting.matchStart) {
      pushNotification(
        "Alert Suppressed 🚫",
        language === "tanglish"
          ? `${team} match kick-off alert settings toggles silent state.`
          : `Match kickoff alerts are disabled for ${team} in settings.`,
        "injury",
        true
      );
      return;
    }

    if (category === "lineup" && !setting.lineupNews) {
      pushNotification(
        "Alert Suppressed 🚫",
        language === "tanglish"
          ? `${team} playing 11 squad news trigger disabled.`
          : `Squad Lineup News alerts are disabled for ${team} in settings.`,
        "injury",
        true
      );
      return;
    }

    pushNotification(title, message, category, true);
  };

  const triggerLiveNotification = async () => {
    try {
      const response = await fetch("/api/notifications/trigger");
      if (response.ok) {
        const data = await response.json();
        pushNotification(data.title, data.message, data.category);
      }
    } catch (err) {
      console.error("Notification channel sync issue:", err);
    }
  };

  const pushNotification = (title: string, message: string, category: string, bypassFilter: boolean = false) => {
    if (!bypassFilter) {
      const associatedTeam = getAssociatedTeam(title, message);
      if (associatedTeam) {
        const setting = teamSettings.find(s => s.team === associatedTeam);
        if (setting) {
          if (!setting.isFavorite) {
            console.log(`Bypassed notification for non-favorite team: ${associatedTeam}`);
            return; // Suppressed
          }
          if (category === "goal" && !setting.goalAlerts) return;
          if (category === "start" && !setting.matchStart) return;
          if (category === "lineup" && !setting.lineupNews) return;
        }
      }
    }

    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    const newAlert: ActiveNotification = {
      id: `alert-${Date.now()}`,
      title,
      message,
      time: timestamp,
      category: (category as any) || "general"
    };

    setNotifications(prev => [newAlert, ...prev]);
    
    // Auto show user notifications count spike briefly
    setShowNotificationCenter(true);
    setTimeout(() => {
      setShowNotificationCenter(false);
    }, 4000);
  };

  // Admin user database manipulations
  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail) return;

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newAdminEmail, role: newAdminRole })
      });

      if (response.ok) {
        const addedUser = await response.json();
        setAdminsList(prev => [...prev, addedUser]);
        setNewAdminEmail("");
        pushNotification("Database Sync complete", `Granted administrative permissions with Role [${newAdminRole}] to: ${newAdminEmail}`, "general");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleAdminStatus = async (id: string, email: string) => {
    try {
      const response = await fetch(`/api/admin/users/${id}/toggle`, { method: "PATCH" });
      if (response.ok) {
        const updated = await response.json();
        setAdminsList(prev => prev.map(u => u.id === id ? updated : u));
        pushNotification("Permissions Changed", `Security clearances revoked or enabled for: ${email}`, "injury");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAdmin = async (id: string, email: string) => {
    try {
      const response = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      if (response.ok) {
        setAdminsList(prev => prev.filter(u => u.id !== id));
        pushNotification("Account Expunged", `Purged credentials registration entry for: ${email}`, "injury");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Login handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail.trim() && loginPass.length >= 4) {
      setUserEmail(loginEmail);
      let assignedRole = "Sports Analyst";
      if (loginEmail.includes("admin") || loginEmail === "tharunb8830@gmail.com") {
        assignedRole = "Super Admin";
      } else if (loginEmail.includes("coach")) {
        assignedRole = "Coach / Tactical Analyst";
      } else if (loginEmail.includes("scout")) {
        assignedRole = "Professional Scout";
      }
      setAuthRole(assignedRole);
      setIsAuthenticated(true);
      pushNotification("Session Authorized", `Clearance code granted for ${loginEmail} (${assignedRole})`, "general");
    }
  };

  // Trigger simulated Google Sign In
  const handleGoogleSignIn = () => {
    setUserEmail("tharunb8830@gmail.com");
    setAuthRole("Super Admin");
    setIsAuthenticated(true);
    pushNotification("Google OAuth complete", "Authenticated as tharunb8830@gmail.com utilizing certified JWT payload.", "general");
  };

  // Match Simulation variables
  const handleGoalEventSimulation = () => {
    if (!selectedMatch) return;
    const isHome = Math.random() > 0.45;
    const goalScorer = isHome 
      ? [`Bukayo Saka`, `Kai Havertz`, `Declan Rice`, `Martin Ødegaard`][Math.floor(Math.random() * 4)]
      : [`Cole Palmer`, `Nicolas Jackson`, `Noni Madueke`][Math.floor(Math.random() * 3)];
    
    const assistProvider = isHome 
      ? "Martinelli" 
      : "Malo Gusto";

    const updatedTimelineEvent = {
      id: `live-event-${Date.now()}`,
      minute: Math.min(90, selectedMatch.minute + Math.floor(Math.random() * 3) + 1),
      type: "goal" as const,
      team: isHome ? ("home" as const) : ("away" as const),
      player: goalScorer,
      detail: `Assist by ${assistProvider}`,
      isKey: true
    };

    const newHomeScore = isHome ? selectedMatch.homeScore + 1 : selectedMatch.homeScore;
    const newAwayScore = !isHome ? selectedMatch.awayScore + 1 : selectedMatch.awayScore;

    const simulatedMatchObj: LiveMatch = {
      ...selectedMatch,
      minute: updatedTimelineEvent.minute,
      homeScore: newHomeScore,
      awayScore: newAwayScore,
      shots: {
        home: selectedMatch.shots.home + (isHome ? 1 : 0),
        away: selectedMatch.shots.away + (!isHome ? 1 : 0)
      },
      shotsOnTarget: {
        home: selectedMatch.shotsOnTarget.home + (isHome ? 1 : 0),
        away: selectedMatch.shotsOnTarget.away + (!isHome ? 1 : 0)
      },
      xg: {
        home: Number((selectedMatch.xg.home + (isHome ? 0.45 : 0.05)).toFixed(2)),
        away: Number((selectedMatch.xg.away + (!isHome ? 0.38 : 0.07)).toFixed(2))
      },
      timeline: [updatedTimelineEvent, ...selectedMatch.timeline]
    };

    // Update matches in state
    setMatches(prev => prev.map(m => m.id === selectedMatch.id ? simulatedMatchObj : m));
    setSelectedMatch(simulatedMatchObj);

    // Push global alert notification
    pushNotification(
      `⚽ GOAL! - ${selectedMatch.league}`,
      `${goalScorer} scores for ${isHome ? selectedMatch.homeTeam : selectedMatch.awayTeam}! Highlight active: (${newHomeScore} - ${newAwayScore})`,
      "goal"
    );
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(currentCodeFile?.filename || "Value");
    setTimeout(() => {
      setCopiedNotification(null);
    }, 2000);
  };

  // Filtering for live search module
  const filteredMatches = matches.filter(m => {
    const term = searchQuery.toLowerCase();
    return (
      m.homeTeam.toLowerCase().includes(term) ||
      m.awayTeam.toLowerCase().includes(term) ||
      m.league.toLowerCase().includes(term) ||
      m.venue.toLowerCase().includes(term)
    );
  });

  return (
    <div id="sportvision-ai-app" className="min-h-screen bg-[#020408] text-slate-100 font-sans flex overflow-hidden relative selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Immersive Atmospheric Radial Lights & Field Layout grids */}
      <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-[140px] pointer-events-none z-0"></div>

      {/* Main Container constrained for absolute full viewport integration */}
      <div className="w-full min-h-screen flex flex-col md:flex-row relative z-10">
        
        {/* Navigation Sidebar/Rail */}
        <aside className="w-full md:w-24 bg-black/40 backdrop-blur-3xl border-b md:border-b-0 md:border-r border-white/5 py-3 sm:py-4 md:py-8 flex md:flex-col items-center justify-between z-20 px-3 sm:px-6 md:px-0 gap-2 sm:gap-4">
          
          {/* Logo Platform Brand Header */}
          <div className="flex md:flex-col items-center shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-400/20 active:scale-95 transition-transform duration-200">
              <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-black stroke-[2.5]" />
            </div>
            <span className="hidden md:block text-[10px] font-bold text-cyan-400 mt-2 tracking-widest font-display">SV-AI</span>
          </div>

          {/* Navigation Buttons Container */}
          <nav className="flex md:flex-col gap-1 sm:gap-2 md:gap-6 flex-1 md:flex-initial justify-around md:justify-start w-full md:w-auto min-w-0 select-none">
            <button 
              id="btn-nav-matches"
              onClick={() => setActiveTab("matches")}
              className={`p-1.5 sm:p-2 md:p-3 rounded-xl transition-all duration-300 relative flex flex-col items-center gap-1 flex-1 md:flex-initial min-w-0 ${activeTab === "matches" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "text-slate-400 hover:text-white"}`}
              title="Live Match Analytics Center"
            >
              <Tv className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="text-[8px] sm:text-[9px] font-semibold truncate max-w-[50px] sm:max-w-none">Match</span>
            </button>

            <button 
              id="btn-nav-players"
              onClick={() => setActiveTab("players")}
              className={`p-1.5 sm:p-2 md:p-3 rounded-xl transition-all duration-300 relative flex flex-col items-center gap-1 flex-1 md:flex-initial min-w-0 ${activeTab === "players" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "text-slate-400 hover:text-white"}`}
              title="Tactical Player Spotlights & Radar"
            >
              <Sliders className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="text-[8px] sm:text-[9px] font-semibold truncate max-w-[50px] sm:max-w-none">Spotlight</span>
            </button>

            <button 
              id="btn-nav-fantasy"
              onClick={() => setActiveTab("fantasy")}
              className={`p-1.5 sm:p-2 md:p-3 rounded-xl transition-all duration-300 relative flex flex-col items-center gap-1 flex-1 md:flex-initial min-w-0 ${activeTab === "fantasy" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "text-slate-400 hover:text-white"}`}
              title="Fantasy Advice & Smart Suggestions"
            >
              <Brain className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 animate-pulse" />
              <span className="text-[8px] sm:text-[9px] font-semibold truncate max-w-[50px] sm:max-w-none">Fantasy</span>
            </button>

            <button 
              id="btn-nav-deliverables"
              onClick={() => {
                setActiveTab("deliverables");
                if (FLUTTER_DELIVERABLES.length > 0 && !currentCodeFile) {
                  setCurrentCodeFile(FLUTTER_DELIVERABLES[0]);
                }
              }}
              className={`p-1.5 sm:p-2 md:p-3 rounded-xl transition-all duration-300 relative flex flex-col items-center gap-1 flex-1 md:flex-initial min-w-0 ${activeTab === "deliverables" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "text-slate-400 hover:text-white"}`}
              title="Flutter & Python Code Deliverables Pack"
            >
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="text-[8px] sm:text-[9px] font-semibold truncate max-w-[50px] sm:max-w-none">Source</span>
            </button>

            {isAuthenticated && (
              <button 
                id="btn-nav-admin"
                onClick={() => setActiveTab("admin")}
                className={`p-1.5 sm:p-2 md:p-3 rounded-xl transition-all duration-300 relative flex flex-col items-center gap-1 flex-1 md:flex-initial min-w-0 ${activeTab === "admin" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-md" : "text-slate-400 hover:text-white"}`}
                title="Management Admin Control Dashboard"
              >
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span className="text-[8px] sm:text-[9px] font-semibold truncate max-w-[50px] sm:max-w-none">Admin</span>
              </button>
            )}
          </nav>

          {/* Bottom Lock / User Avatar profile indicators */}
          <div className="flex md:flex-col items-center gap-2 sm:gap-4 shrink-0">
            {isAuthenticated ? (
              <div className="flex md:flex-col items-center gap-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 p-0.5 relative active:scale-95 cursor-pointer shrink-0" onClick={() => pushNotification("My Account Info", `Logged in securely as ${userEmail} using custom admin clearances.`, "general")}>
                  <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold text-cyan-400 font-mono">
                    {userEmail.substring(0, 2).toUpperCase()}
                  </div>
                </div>
                <button 
                  id="btn-signout"
                  onClick={() => {
                    setIsAuthenticated(false);
                    pushNotification("De-authorized Session", "Secure JWT validation credentials purged from browser local storage.", "injury");
                  }}
                  className="p-1 sm:p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors shrink-0"
                  title="Sign Out Platform"
                >
                  <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            ) : (
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            )}
          </div>
        </aside>

        {/* Content Wrapper for dynamic viewport configurations */}
        <main className="flex-1 flex flex-col overflow-y-auto min-h-0 pl-0 pr-0">
          
          {/* Header Dashboard Ticker bar */}
          <header className="p-4 md:py-6 md:px-8 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-black/20 gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-black font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/70">
                  SportVision <span className="text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded-md border border-cyan-500/20">AI</span>
                </h1>
                <span className="text-[10px] font-bold text-slate-500 border border-slate-700/60 rounded px-1.5 py-0.5 tracking-wider bg-slate-900/50 uppercase">v1.2 Live</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-mono">Real-Time Sports Analytics Platform • Google AI Studio Core</p>
            </div>

            {/* Quick Live Control panel actions */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {/* Language Selection Badge */}
              <div className="flex bg-slate-900 border border-white/10 rounded-full p-0.5 select-none shrink-0" title="Select Platform Language">
                <button 
                  id="btn-lang-en"
                  onClick={() => {
                    setLanguage("english");
                    pushNotification("Language Switched", "High-Tech Professional English vocabulary loaded.", "general");
                  }}
                  className={`px-3 py-1 sm:py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all duration-200 ${language === "english" ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-black shadow-md" : "text-slate-400 hover:text-white"}`}
                >
                  ENG
                </button>
                <button 
                  id="btn-lang-tl"
                  onClick={() => {
                    setLanguage("tanglish");
                    pushNotification("பாஷை மாறியாச்சு! 🔥", "Gethu Chennai Sports Commentary Tamil + English mode activated. Enjoy!", "general");
                  }}
                  className={`px-3 py-1 sm:py-1.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase transition-all duration-200 flex items-center gap-1 ${language === "tanglish" ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md shadow-pink-500/20" : "text-slate-400 hover:text-white"}`}
                >
                  <span>தமிழ்</span>
                  <span className="text-[7px] bg-white/20 px-1 rounded text-white font-mono scale-90">TL</span>
                </button>
              </div>

              {/* Ingestion notification trigger */}
              <button
                id="btn-toast-simulator"
                onClick={triggerLiveNotification}
                className="px-4 py-2 bg-white/5 border border-white/10 hover:border-cyan-500/30 text-slate-200 text-xs rounded-full flex items-center gap-2 active:scale-95 transition-all cursor-pointer font-mono"
                title="Pulse simulated webhook sport data arrival stream"
              >
                <Bell className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
                <span>Simulate Goal Alert</span>
              </button>

              <button
                id="btn-insights-trigger"
                onClick={() => {
                  if (selectedMatch) {
                    executeAiAnalysis(selectedMatch);
                  } else if (matches.length > 0) {
                    executeAiAnalysis(matches[0]);
                  }
                }}
                disabled={loadingAi}
                className="px-4 py-2 bg-gradient-to-br from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-bold text-xs rounded-full shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
              >
                <Brain className={`w-3.5 h-3.5 text-black ${loadingAi ? "animate-spin" : ""}`} />
                <span>{loadingAi ? "RECALCULATING..." : "RUN AI INSIGHTS"}</span>
              </button>
              
              {/* Custom Settings preference trigger */}
              <button
                id="btn-settings-trigger"
                onClick={() => setShowSettingsModal(true)}
                className="p-2.5 bg-slate-900 border border-white/10 hover:border-cyan-500/35 rounded-full hover:bg-slate-800 transition-colors text-slate-200 cursor-pointer duration-200"
                title="Configure sports preferences and notifications"
              >
                <Settings className="w-4 h-4" />
              </button>

              {/* Active notifications status indicator */}
              <div className="relative">
                <button 
                  id="btn-alert-ticker"
                  onClick={() => setShowNotificationCenter(!showNotificationCenter)}
                  className="p-2.5 bg-slate-900 border border-white/10 rounded-full hover:bg-slate-800 transition-colors relative"
                >
                  <Bell className="w-4 h-4 text-slate-200" />
                  {notifications.length > 0 && (
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#020408]"></span>
                  )}
                </button>

                {/* Notifications Stack Dropdown Drawer */}
                {showNotificationCenter && (
                  <div className="absolute right-0 mt-3 w-80 bg-slate-950 border border-white/10 rounded-2xl p-4 shadow-2xl z-50 text-xs text-left max-h-[300px] overflow-y-auto glass-panel-glow">
                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/5">
                      <span className="font-bold uppercase tracking-wider text-cyan-400 font-mono">Live Sport Alerts Stream ({notifications.length})</span>
                      <button className="text-[10px] text-slate-500 hover:text-white" onClick={() => setNotifications([])}>Clear</button>
                    </div>
                    {notifications.length === 0 ? (
                      <p className="text-slate-500 text-center py-4">No sports web alerts triggered. Try clicking "Simulate Goal Alert".</p>
                    ) : (
                      <div className="space-y-3">
                        {notifications.map((notif) => (
                          <div key={notif.id} className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors border-l-2 border-cyan-400">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-slate-200">{notif.title}</span>
                              <span className="text-[9px] text-slate-500 font-mono">{notif.time}</span>
                            </div>
                            <p className="text-slate-400 leading-relaxed text-[11px]">{notif.message}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Dynamic Banner Ticker for Goals and Lineup information */}
          {notifications.length > 0 && (
            <div className="bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-[#020408] border-b border-white/5 py-2 px-4 md:px-8 text-xs flex items-center justify-between overflow-hidden">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="text-[9px] bg-cyan-400 text-black font-bold uppercase px-1.5 py-0.5 rounded tracking-widest flex items-center gap-1 animate-pulse shrink-0 font-mono">
                  <Flame className="w-2.5 h-2.5" /> LIVE RECENT
                </span>
                <p className="truncate text-slate-300 font-mono">
                  {notifications[0].title}: {notifications[0].message}
                </p>
              </div>
              <span className="text-[10px] text-slate-500 shrink-0 hidden sm:inline ml-4">
                Ticker calibrated: 2026-06-02T15:02:25Z
              </span>
            </div>
          )}

          {/* Secure Login Bypass Form if session not authenticated */}
          {!isAuthenticated ? (
            <div className="flex-1 flex items-center justify-center p-6 min-h-[500px]">
              <div className="w-full max-w-md bg-slate-900/60 p-8 rounded-3xl border border-white/10 glass-panel relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-cyan-500/25">
                  <Lock className="w-8 h-8 text-black" />
                </div>
                
                <h2 className="text-xl font-bold mb-2">Access SportVision AI</h2>
                <p className="text-xs text-slate-400 mb-6">Enter platform credentials. Use test values to experience full Super Admin database access levels.</p>

                <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5" htmlFor="login-email">Email Address</label>
                    <input 
                      id="login-email"
                      type="email" 
                      placeholder="tharunb8830@gmail.com" 
                      className="w-full px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest" htmlFor="login-password">JWT Cryptographic Key</label>
                      <button 
                        type="button" 
                        onClick={() => setShowForgotModal(true)} 
                        className="text-[10px] text-cyan-400 hover:underline"
                      >
                        Forgot?
                      </button>
                    </div>
                    <input 
                      id="login-password"
                      type="password" 
                      placeholder="••••••••" 
                      className="w-full px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      required
                    />
                  </div>

                  <button 
                    id="btn-login-auth"
                    type="submit" 
                    className="w-full py-2.5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                  >
                    Authorize Session Gateways
                  </button>
                </form>

                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                  <span className="relative bg-[#020408] px-3 text-[10px] text-slate-500 uppercase tracking-widest">or integrate</span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <button 
                    id="btn-google-sign-in"
                    onClick={handleGoogleSignIn}
                    className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Authenticate via Google JWT SSO</span>
                  </button>
                </div>

                {showForgotModal && (
                  <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-center p-6 text-left border border-cyan-500/20 rounded-3xl z-40">
                    <h3 className="text-base font-bold text-cyan-400 mb-2">Reset Password Verification</h3>
                    <p className="text-xs text-slate-400 mb-4">Provide your email registry. Our JWT dispatch systems will emit a manual session reset password key instantly.</p>
                    <input 
                      type="email" 
                      placeholder="Enter registered email" 
                      className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs text-slate-200 mb-4 focus:outline-none focus:border-cyan-400"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <button 
                        type="button" 
                        onClick={() => {
                          setShowForgotModal(false);
                          if (forgotEmail.trim()) {
                            pushNotification("Reset Link Transmitted", `Instruction guides emitted to verification inbox: ${forgotEmail}`, "general");
                          }
                        }} 
                        className="flex-1 py-2 bg-cyan-400 text-black font-bold text-xs rounded-xl"
                      >
                        Send Instructions
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setShowForgotModal(false)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs"
                      >
                        Abort
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              {/* Standard Multi-View Core UI System */}
              {/* TAB 1: Live Match Center & Ingestion Panel */}
              {activeTab === "matches" && (
                <div id="view-matches-content" className="space-y-6 flex-1 flex flex-col">
                  
                  {/* Matches List Header Search bar */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-lg font-bold flex items-center gap-2">
                        <Activity className="w-5 h-5 text-cyan-400" />
                        <span>{t("activeMatches")}</span>
                      </h2>
                      <p className="text-xs text-slate-400">{t("subTextMatches")}</p>
                    </div>
 
                    {/* Search Field */}
                    <div className="w-full md:w-80 relative">
                      <input 
                        id="search-input-box"
                        type="search"
                        placeholder={t("searchPlaceholder")}
                        className="w-full bg-slate-900/60 border border-white/15 rounded-full py-2 pl-10 pr-4 text-xs focus:ring-1 focus:ring-cyan-400 focus:outline-none text-slate-100"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    </div>
                  </div>

                  {/* Sport Filter Controls Bar */}
                  <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-2">
                    <button
                      id="sport-filter-all"
                      onClick={() => setSelectedSport("all")}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedSport === "all" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "bg-[#0b0e1a] border border-white/5 text-slate-400 hover:text-slate-200"}`}
                    >
                      🎪 {language === "tanglish" ? "Ellaa Category-um (All Sports)" : "All Matches"}
                    </button>
                    <button
                      id="sport-filter-football"
                      onClick={() => {
                        setSelectedSport("football");
                        const fb = matches.find(m => (m.sport || "football") === "football");
                        if (fb) setSelectedMatch(fb);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${selectedSport === "football" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "bg-[#0b0e1a] border border-white/5 text-slate-400 hover:text-slate-200"}`}
                    >
                      ⚽ {language === "tanglish" ? "Kaal-pandhu (Football)" : "Football"}
                    </button>
                    <button
                      id="sport-filter-cricket"
                      onClick={() => {
                        setSelectedSport("cricket");
                        const cr = matches.find(m => m.sport === "cricket");
                        if (cr) setSelectedMatch(cr);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${selectedSport === "cricket" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" : "bg-[#0b0e1a] border border-white/5 text-slate-400 hover:text-slate-200"}`}
                    >
                      🏏 {language === "tanglish" ? "Namma Cricket (Gethu)" : "India Cricket matches"}
                    </button>
                  </div>

                  {/* Top Live Fixtures Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {loadingMatches ? (
                      <div className="col-span-2 py-8 text-center text-slate-400">Loading live matches registry...</div>
                    ) : filteredMatches.length === 0 ? (
                      <div className="col-span-2 py-8 text-center text-slate-400">No match records matched filter "{searchQuery}"</div>
                    ) : (
                      filteredMatches.map((match) => (
                        <div 
                          key={match.id}
                          id={`match-card-${match.id}`}
                          onClick={() => setSelectedMatch(match)}
                          className={`p-4 rounded-3xl border transition-all cursor-pointer relative overflow-hidden ${selectedMatch?.id === match.id ? "bg-gradient-to-r from-cyan-950/20 via-slate-900 to-purple-950/10 border-cyan-500/35 shadow-lg shadow-cyan-950/30" : "bg-slate-900/40 border-white/5 hover:border-white/10"}`}
                        >
                          <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-400/5 rounded-full blur-xl"></div>
                          
                          {/* Row details */}
                          <div className="flex justify-between items-center mb-3 text-[11px] text-slate-400 font-mono">
                            <span>{match.league}</span>
                            <div className="flex items-center gap-2">
                              {match.status === "LIVE" ? (
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-[10px] border border-emerald-500/20">
                                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                                  LIVE {match.minute}'
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-[9px] uppercase tracking-wider font-bold">UPCOMING</span>
                              )}
                            </div>
                          </div>

                          <div className="flex justify-between items-center px-4">
                            <div className="flex flex-col items-center gap-1.5 w-24">
                              <span className="text-3xl">{match.homeLogo}</span>
                              <span className="font-bold text-xs truncate w-full text-center text-slate-200">{match.homeTeam}</span>
                            </div>
                            
                            {match.sport === "cricket" ? (
                              <div className="text-center">
                                <div className="text-xs font-black font-mono text-cyan-400 bg-white/5 px-2.5 py-1.5 rounded-xl border border-white/10 flex items-center justify-center gap-1.5 min-w-[124px]">
                                  {match.id === "match-3" ? (
                                    <div className="flex flex-col text-[10px] leading-tight font-sans">
                                      <div className="text-slate-100 flex items-center justify-between gap-3 font-bold">
                                        <span>🇮🇳 IND:</span> <span className="font-mono text-cyan-300">182/9</span>
                                      </div>
                                      <div className="text-slate-400 flex items-center justify-between gap-3">
                                        <span>🇵🇰 PAK:</span> <span className="font-mono">181/10</span>
                                      </div>
                                      <div className="text-[8px] text-emerald-400 font-bold mt-1 font-mono uppercase">
                                        IND WON BY 1 WKT (19.1)
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col text-[10px] leading-tight font-sans">
                                      <div className="text-slate-100 flex items-center justify-between gap-3 font-bold">
                                        <span>🇮🇳 IND:</span> <span className="font-mono text-cyan-300">385 & 82/1</span>
                                      </div>
                                      <div className="text-slate-400 flex items-center justify-between gap-3">
                                        <span>🇦🇺 AUS:</span> <span className="font-mono">312 & 320</span>
                                      </div>
                                      <div className="text-[8px] text-emerald-400 font-bold mt-1 font-mono uppercase">
                                        IND WON BY 9 WKTS!
                                      </div>
                                    </div>
                                  )}
                                </div>
                                <span className="text-[9px] text-slate-500 mt-1.5 block font-mono">{match.venue.split(",")[0]}</span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center justify-center">
                                {match.status === "LIVE" ? (
                                  <span className="text-2xl font-black font-display font-mono tracking-tight text-white px-3 py-1 bg-white/5 rounded-xl border border-white/10">
                                    {match.homeScore} - {match.awayScore}
                                  </span>
                                ) : (
                                  <span className="text-xs text-slate-500 font-bold px-3 py-1 bg-white/5 rounded-full border border-white/5">0 : 0 VS</span>
                                )}
                                <span className="text-[9px] text-slate-500 mt-2 font-mono">{match.venue.split(",")[0]}</span>
                              </div>
                            )}

                            <div className="flex flex-col items-center gap-1.5 w-24">
                              <span className="text-3xl">{match.awayLogo}</span>
                              <span className="font-bold text-xs truncate w-full text-center text-slate-200">{match.awayTeam}</span>
                            </div>
                          </div>

                          {/* Quick xGs and Win probabilities breakdown */}
                          <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
                            <div>
                              <span>Running Predictor: </span>
                              <span className="text-cyan-400 font-bold font-mono">
                                {match.sport === 'cricket' ? (
                                  match.id === 'match-3' ? "IND-88% / PAK-11%" : "IND-75% / AUS-20%"
                                ) : (
                                  match.id === "match-2" ? "RM-45% / BAR-35%" : "ARS-65% / CHE-20%"
                                )}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span>{match.sport === 'cricket' ? "Target/Ovs:" : "Live xG:"}</span>
                              <span className="font-bold font-mono text-slate-300">
                                {match.sport === 'cricket' ? (
                                  match.id === 'match-3' ? "182 / 20.0" : "Day 5 Over"
                                ) : (
                                  `${match.xg.home} - ${match.xg.away}`
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Main Active Selected Match Dashboard Panel */}
                  {selectedMatch && (
                    <div id="active-match-analytics-panel" className="bg-[#0c1224]/80 border border-white/10 rounded-[32px] p-6 lg:p-8 space-y-8 glass-panel-glow relative overflow-hidden">
                      <div className="absolute top-0 right-1/4 w-[25%] h-[25%] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                      
                      {/* Interactive Match Header with score and live telemetry updates */}
                      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                        <div>
                          <div className="flex items-center flex-wrap gap-2 text-xs font-bold text-cyan-400 font-mono">
                            <span>{selectedMatch.league}</span>
                            <span>•</span>
                            <span>{selectedMatch.venue}</span>
                          </div>
                          <h3 className="text-xl md:text-2xl font-black mt-1">Live Match Intelligence Command</h3>
                          <p className="text-slate-400 text-xs">Simulating neural updates, strategic possession cycles, and statistical reports.</p>
                        </div>
                        
                        {/* Simulation trigger buttons */}
                        {selectedMatch.status === "LIVE" && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400 font-bold mr-1">Tweak Simulation:</span>
                            <button
                              id="btn-simulate-goal"
                              onClick={handleGoalEventSimulation}
                              className="px-4 py-2 bg-emerald-500 text-black font-extrabold text-xs rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-all cursor-pointer font-mono"
                            >
                              ⚽ Home/Away Goal (+xG)
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Immersive Scoreboard Layout */}
                      <div className="grid grid-cols-1 md:grid-cols-3 bg-black/40 border border-white/5 rounded-3xl p-6 relative overflow-hidden items-center text-center gap-6 md:gap-0">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none"></div>
                        
                        {/* Team A Details */}
                        <div className="flex flex-col items-center gap-2">
                          <span className="text-5xl">{selectedMatch.homeLogo}</span>
                          <span className="font-extrabold text-base tracking-tight text-white">{selectedMatch.homeTeam}</span>
                          
                          {/* Form records */}
                          <div className="flex gap-1.5 mt-2">
                            {selectedMatch.form.home.map((f, i) => (
                              <span key={i} className={`w-5 h-5 px-1.5 py-0.5 rounded text-[9px] font-bold ${f === "W" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : f === "D" ? "bg-amber-400/20 text-amber-400 border border-amber-400/30" : "bg-red-500/20 text-red-500 border border-red-500/30"}`}>
                                {f}
                              </span>
                            ))}
                          </div>
                          
                          <div className="mt-2 text-[10px] text-slate-500">Form (Recent matches)</div>
                        </div>

                        {/* Interactive Dynamic Core Scoreboard */}
                        <div className="flex flex-col items-center">
                          {selectedMatch.sport === "cricket" ? (
                            <div className="flex flex-col items-center select-none">
                              {selectedMatch.id === "match-3" ? (
                                <div className="text-center space-y-2">
                                  <div className="text-4xl md:text-5xl font-black font-mono tracking-tight text-white">
                                    182/9 <span className="text-xs text-cyan-400 block font-normal mt-1">(19.1 Overs)</span>
                                  </div>
                                  <div className="text-xs text-slate-400 font-bold">
                                    Target: 182 | Run rate: 9.5
                                  </div>
                                  <div className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md text-[10px] uppercase font-mono font-bold tracking-widest animate-pulse max-w-[210px]">
                                    🏏 {language === "tanglish" ? "India thrillin-a Jeichitanga! 🔥" : "India chased down target"}
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center space-y-2">
                                  <div className="text-4xl md:text-5xl font-black font-mono tracking-tight text-white">
                                    385 & 82/1 <span className="text-xs text-cyan-400 block font-normal mt-1">(Day 5 • Stumps)</span>
                                  </div>
                                  <div className="text-xs text-slate-400 font-bold">
                                    Lead by 155 | Ashwin-Jadeja Spin Card
                                  </div>
                                  <div className="inline-block px-3 py-1 bg-amber-500/10 text-amber-500 border border-yellow-500/20 rounded-md text-[10px] uppercase font-mono font-bold tracking-widest animate-pulse max-w-[210px]">
                                    🏏 {language === "tanglish" ? "Spin bowl-la podi podi aakitanga!" : "India completely dominating"}
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <>
                              <div className="text-5xl md:text-6xl font-black font-display tracking-tight flex items-center gap-4 text-white">
                                <span>{selectedMatch.homeScore}</span>
                                <span className="text-slate-600 font-mono">:</span>
                                <span>{selectedMatch.awayScore}</span>
                              </div>
                              
                              <div className="mt-3 px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-cyan-400 font-mono tracking-widest uppercase">
                                {selectedMatch.status === "LIVE" ? `Minute: ${selectedMatch.minute}'` : "UPCOMING MATCH"}
                              </div>
                            </>
                          )}

                          {/* Dynamic predictions tracker under scoreboard */}
                          {aiAnalysis && (
                            <div className="mt-4 flex flex-col items-center w-full max-w-[200px]">
                              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                                {selectedMatch.sport === "cricket" ? t("winRate") : "Predicted Match xG Analysis"}
                              </span>
                              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden flex mt-1">
                                <div 
                                  className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" 
                                  style={{ width: `${selectedMatch.sport === "cricket" ? (selectedMatch.id === "match-3" ? 88 : 75) : (aiAnalysis.expectedGoals.home / (aiAnalysis.expectedGoals.home + aiAnalysis.expectedGoals.away || 1)) * 100}%` }}
                                ></div>
                                <div 
                                  className="h-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" 
                                  style={{ width: `${selectedMatch.sport === "cricket" ? (selectedMatch.id === "match-3" ? 12 : 25) : (aiAnalysis.expectedGoals.away / (aiAnalysis.expectedGoals.home + aiAnalysis.expectedGoals.away || 1)) * 100}%` }}
                                ></div>
                              </div>
                              <div className="w-full flex justify-between text-[11px] font-bold mt-1 text-slate-300 font-mono">
                                <span className="text-cyan-400">
                                  {selectedMatch.sport === "cricket" ? (selectedMatch.id === "match-3" ? "IND 88%" : "IND 75%") : `${aiAnalysis.expectedGoals.home} ${language === "tanglish" ? "Goals" : "xG"}`}
                                </span>
                                <span className="text-purple-400">
                                  {selectedMatch.sport === "cricket" ? (selectedMatch.id === "match-3" ? "PAK 12%" : "AUS 25%") : `${aiAnalysis.expectedGoals.away} ${language === "tanglish" ? "Goals" : "xG"}`}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Team B Details */}
                        <div className="flex flex-col items-center gap-2">
                          <span className="text-5xl">{selectedMatch.awayLogo}</span>
                          <span className="font-extrabold text-base tracking-tight text-white">{selectedMatch.awayTeam}</span>
                          
                          {/* Form records */}
                          <div className="flex gap-1.5 mt-2">
                            {selectedMatch.form.away.map((f, i) => (
                              <span key={i} className={`w-5 h-5 px-1.5 py-0.5 rounded text-[9px] font-bold ${f === "W" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : f === "D" ? "bg-amber-400/20 text-amber-400 border border-amber-400/30" : "bg-red-500/20 text-red-500 border border-red-500/30"}`}>
                                {f}
                              </span>
                            ))}
                          </div>
                          
                          <div className="mt-2 text-[10px] text-slate-500">Form (Recent matches)</div>
                        </div>
                      </div>

                      {/* STATS COMPARISON GRID & COGNITIVE TIMELINES */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Column 1: Core Performance Ratios */}
                        <div className="bg-slate-900/40 border border-white/5 p-4 md:p-6 rounded-2xl space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-[#00d2ff]">
                            {selectedMatch.sport === "cricket" ? t("cricketLiveDetails") : "Core Match Ratios"}
                          </h4>
                          
                          {selectedMatch.sport === "cricket" ? (
                            <div className="space-y-4 select-none">
                              {/* Run rate requirement metrics */}
                              <div>
                                <div className="flex justify-between items-center text-xs mb-1 font-mono">
                                  <span>Required Run Rate</span>
                                  <span className="font-cyan-400 font-bold">9.5 RPO vs 7.4 (Current)</span>
                                </div>
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex">
                                  <div className="h-full bg-cyan-400" style={{ width: `78%` }}></div>
                                  <div className="h-full bg-purple-500" style={{ width: `22%` }}></div>
                                </div>
                              </div>

                              {/* Dot Balls Rate */}
                              <div>
                                <div className="flex justify-between items-center text-xs mb-1 font-mono">
                                  <span>Dot Balls Bowled</span>
                                  <span className="font-bold">48 (IND) vs 42 (PAK)</span>
                                </div>
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex">
                                  <div className="h-full bg-purple-500" style={{ width: `53%` }}></div>
                                  <div className="h-full bg-cyan-400" style={{ width: `47%` }}></div>
                                </div>
                              </div>

                              {/* Boundaries */}
                              <div className="pt-2 flex justify-between items-center text-xs font-mono border-t border-white/5">
                                <span>Total Fours / Sixes:</span>
                                <span className="font-bold text-slate-300">18 / 9 vs 15 / 6</span>
                              </div>

                              {/* Extra deliveries */}
                              <div className="flex justify-between items-center text-xs font-mono">
                                <span>Sundries/Extras:</span>
                                <span className="font-bold text-slate-300">8 (W5, NB1) vs 12 (W9)</span>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              {/* Possession Ratio */}
                              <div>
                                <div className="flex justify-between items-center text-xs mb-1 font-mono">
                                  <span className="text-xs">Possession Ratio</span>
                                  <span className="font-bold text-cyan-400">{selectedMatch.possession.home}% vs {selectedMatch.possession.away}%</span>
                                </div>
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex">
                                  <div className="h-full bg-cyan-400" style={{ width: `${selectedMatch.possession.home}%` }}></div>
                                  <div className="h-full bg-purple-500" style={{ width: `${selectedMatch.possession.away}%` }}></div>
                                </div>
                              </div>

                              {/* Shots on Target */}
                              <div>
                                <div className="flex justify-between items-center text-xs mb-1 font-mono">
                                  <span>Shots On Target</span>
                                  <span className="font-bold">{selectedMatch.shotsOnTarget.home} ({selectedMatch.shots.home}) vs {selectedMatch.shotsOnTarget.away} ({selectedMatch.shots.away})</span>
                                </div>
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex">
                                  <div className="h-full bg-cyan-400" style={{ width: `${(selectedMatch.shotsOnTarget.home / (selectedMatch.shotsOnTarget.home + selectedMatch.shotsOnTarget.away || 1)) * 100}%` }}></div>
                                  <div className="h-full bg-purple-500" style={{ width: `${(selectedMatch.shotsOnTarget.away / (selectedMatch.shotsOnTarget.home + selectedMatch.shotsOnTarget.away || 1)) * 100}%` }}></div>
                                </div>
                              </div>

                              {/* Pass Accuracy */}
                              <div>
                                <div className="flex justify-between items-center text-xs mb-1 font-mono">
                                  <span>Pass Accuracy</span>
                                  <span className="font-bold">{selectedMatch.passAccuracy.home}% vs {selectedMatch.passAccuracy.away}%</span>
                                </div>
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex">
                                  <div className="h-full bg-cyan-400" style={{ width: `${selectedMatch.passAccuracy.home}%` }}></div>
                                  <div className="h-full bg-purple-500" style={{ width: `${selectedMatch.passAccuracy.away}%` }}></div>
                                </div>
                              </div>

                              {/* Fouls */}
                              <div>
                                <div className="flex justify-between items-center text-xs mb-1 font-mono">
                                  <span>Fouls count</span>
                                  <span className="font-bold">{selectedMatch.fouls.home} vs {selectedMatch.fouls.away}</span>
                                </div>
                              </div>

                              {/* Saves */}
                              <div className="pt-2 flex justify-between items-center text-xs font-mono">
                                <span>Goalkeeper Saves:</span>
                                <span className="font-bold text-slate-300">{selectedMatch.saves.home} vs {selectedMatch.saves.away}</span>
                              </div>

                              {/* Corners */}
                              <div className="flex justify-between items-center text-xs font-mono">
                                <span>Corners won:</span>
                                <span className="font-bold text-slate-300">{selectedMatch.corners.home} vs {selectedMatch.corners.away}</span>
                              </div>
                            </div>
                          )}
                          
                          {/* H2H history counts */}
                          <div className="mt-4 pt-4 border-t border-white/5 space-y-1.5 text-xs">
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Historic H2H records</span>
                            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono font-bold pt-1">
                              <div className="p-2 bg-white/5 rounded border border-white/5">
                                <div className="text-cyan-400">{selectedMatch.h2h.homeWins}</div>
                                <div className="text-[8px] text-slate-500">IND WINS</div>
                              </div>
                              <div className="p-2 bg-white/5 rounded border border-white/5">
                                <div className="text-slate-300">{selectedMatch.h2h.draws}</div>
                                <div className="text-[8px] text-slate-500">DRAWS</div>
                              </div>
                              <div className="p-2 bg-white/5 rounded border border-white/5">
                                <div className="text-purple-400">{selectedMatch.h2h.awayWins}</div>
                                <div className="text-[8px] text-slate-500">{selectedMatch.sport === "cricket" ? "OPP WINS" : "AWAY WINS"}</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Column 2: Cognitive Prediction Engine Insights Panel */}
                        <div className="md:col-span-2 bg-gradient-to-br from-purple-950/15 to-[#0b0e1b] border border-cyan-500/15 p-4 md:p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between">
                          <div className="absolute top-0 right-0 p-2 bg-purple-500/20 text-purple-300 rounded-bl-xl text-[8px] font-mono font-bold tracking-widest uppercase">
                            Google GenAI • Cognitive Model
                          </div>
                          
                          <div className="space-y-4">
                            <div className="flex items-center gap-2">
                              <Brain className="w-5 h-5 text-purple-400 animate-pulse" />
                              <h4 className="text-xs font-bold uppercase tracking-widest text-[#cf54fc]">AI Predictive Analyzer Insights</h4>
                            </div>

                            {loadingAi ? (
                              <div className="py-12 flex flex-col items-center justify-center gap-2">
                                <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
                                <span className="text-xs text-cyan-400 font-mono animate-pulse">Running advanced sports heuristic predictions...</span>
                              </div>
                            ) : aiAnalysis ? (
                              <div className="space-y-4">
                                
                                {/* Predicted Win Prob Bar */}
                                <div>
                                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Heuristic Win Likelihood Probability</span>
                                  <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex mt-1">
                                    <div 
                                      className="h-full bg-cyan-400 flex items-center justify-center text-[8px] font-black text-black" 
                                      style={{ width: `${aiAnalysis.winProbability.home}%` }}
                                      title="Home Win Prob"
                                    >
                                      {aiAnalysis.winProbability.home}%
                                    </div>
                                    <div 
                                      className="h-full bg-slate-600 flex items-center justify-center text-[8px] font-black text-white" 
                                      style={{ width: `${aiAnalysis.winProbability.draw}%` }}
                                      title="Draw Prob"
                                    >
                                      {aiAnalysis.winProbability.draw}%
                                    </div>
                                    <div 
                                      className="h-full bg-purple-500 flex items-center justify-center text-[8px] font-black text-white" 
                                      style={{ width: `${aiAnalysis.winProbability.away}%` }}
                                      title="Away Win Prob"
                                    >
                                      {aiAnalysis.winProbability.away}%
                                    </div>
                                  </div>
                                  <div className="flex justify-between text-[9px] text-slate-500 mt-1 font-mono">
                                    <span>{selectedMatch.homeTeam} Win ({aiAnalysis.winProbability.home}%)</span>
                                    <span>Draw ({aiAnalysis.winProbability.draw}%)</span>
                                    <span>{selectedMatch.awayTeam} Win ({aiAnalysis.winProbability.away}%)</span>
                                  </div>
                                </div>

                                {/* Tactical reports list */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1">
                                    <span className="text-[9px] text-cyan-400 uppercase tracking-widest font-bold font-mono">Manager Tactical Blueprint</span>
                                    <p className="text-slate-300 leading-relaxed text-[11px]">{aiAnalysis.tacticalInsight}</p>
                                  </div>

                                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1">
                                    <span className="text-[9px] text-purple-400 uppercase tracking-widest font-bold font-mono">Key Direct Match Battle</span>
                                    <p className="text-slate-300 leading-relaxed text-[11px]">{aiAnalysis.keyBattle}</p>
                                  </div>
                                </div>

                                {/* Strengths */}
                                <div className="grid grid-cols-2 gap-3 text-[11px]">
                                  <div className="space-y-1">
                                    <span className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Home Team Strengths:</span>
                                    <ul className="list-disc pl-3 text-slate-300 space-y-1">
                                      {aiAnalysis.teamStrengths.home.map((st, idx) => <li key={idx}>{st}</li>)}
                                    </ul>
                                  </div>
                                  <div className="space-y-1">
                                    <span className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Away Team Strengths:</span>
                                    <ul className="list-disc pl-3 text-slate-300 space-y-1">
                                      {aiAnalysis.teamStrengths.away.map((st, idx) => <li key={idx}>{st}</li>)}
                                    </ul>
                                  </div>
                                </div>

                                {aiAnalysis.notice && (
                                  <div className="p-2.5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-[10px] text-slate-400 leading-relaxed flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0" />
                                    <span>{aiAnalysis.notice}</span>
                                  </div>
                                )}

                              </div>
                            ) : (
                              <p className="text-slate-500 text-center py-6 text-xs">Failed to calculate predictive analysis.</p>
                            )}
                          </div>

                          <div className="mt-4 pt-3 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center text-[10px] text-slate-400 gap-2">
                            <span>Analysis parameters: Multi-Factor Regression metrics based on minute, goal differentials and raw xG.</span>
                            <span className="text-purple-400 font-bold font-mono uppercase bg-purple-950/40 px-1.5 py-0.5 rounded">Scikit-Learn Standard</span>
                          </div>
                        </div>

                      </div>

                      {/* PLAYER PERFORMANCE INDEX TABLE */}
                      <div className="pt-4 border-t border-white/5 space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-bold flex items-center gap-2 text-slate-200">
                            <Sliders className="w-4 h-4 text-[#00d2ff]" />
                            <span>Player Performance Tracking Index</span>
                          </h4>
                          <span className="text-xs text-slate-500">Select single player to render heatmap and core spotlight stats.</span>
                        </div>

                        {/* Team Picker (Home vs Away) for list */}
                        <div className="flex gap-2 bg-slate-900/60 p-1 rounded-xl w-fit">
                          <button 
                            onClick={() => setSelectedPlayerType("home")}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${selectedPlayerType === "home" ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/20" : "text-slate-400 hover:text-slate-200"}`}
                          >
                            🔴 {selectedMatch.homeTeam} Squad
                          </button>
                          <button 
                            onClick={() => setSelectedPlayerType("away")}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${selectedPlayerType === "away" ? "bg-purple-500 text-white shadow-md shadow-purple-500/20" : "text-slate-400 hover:text-slate-200"}`}
                          >
                            🔵 {selectedMatch.awayTeam} Squad
                          </button>
                        </div>

                        {/* Responsive Matrix grid breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          
                          {/* Left List of squad */}
                          <div className="md:col-span-2 overflow-x-auto">
                            <table className="w-full text-left text-xs text-slate-300">
                              <thead>
                                <tr className="border-b border-white/10 text-slate-500 font-mono text-[9px] uppercase tracking-wider">
                                  {selectedMatch.sport === "cricket" ? (
                                    <>
                                      <th className="py-2">Player Name</th>
                                      <th className="py-2">Role</th>
                                      <th className="py-2 text-center">Rating</th>
                                      <th className="py-2 text-center">Runs</th>
                                      <th className="py-2 text-center">Balls</th>
                                      <th className="py-2 text-center">S/R</th>
                                      <th className="py-2 text-center">Wkts</th>
                                      <th className="py-2 text-center">Econ</th>
                                    </>
                                  ) : (
                                    <>
                                      <th className="py-2">Player Name</th>
                                      <th className="py-2">Position</th>
                                      <th className="py-2 text-center">Rating</th>
                                      <th className="py-2 text-center">Goals</th>
                                      <th className="py-2 text-center">Assists</th>
                                      <th className="py-2 text-center">Passes (Acc)</th>
                                      <th className="py-2 text-center">Tackles</th>
                                    </>
                                  )}
                                </tr>
                              </thead>
                              <tbody>
                                {(selectedPlayerType === "home" ? selectedMatch.players.home : selectedMatch.players.away).map((pl, idx) => (
                                  <tr 
                                    key={idx}
                                    onClick={() => setSelectedPlayerIndex(idx)}
                                    className={`border-b border-white/5 hover:bg-white/5 transition-all cursor-pointer ${selectedPlayerIndex === idx ? "bg-cyan-500/10 font-bold text-white border-l-2 border-l-cyan-400 pl-2" : ""}`}
                                  >
                                    {selectedMatch.sport === "cricket" ? (
                                      <>
                                        <td className="py-2 px-1 text-slate-200">{pl.name}</td>
                                        <td className="py-1 font-mono text-[10px] text-slate-400">{pl.pos}</td>
                                        <td className="py-1 text-center">
                                          <span className={`px-1.5 py-0.5 rounded font-bold font-mono text-[11px] ${pl.rating >= 8.0 ? "bg-emerald-500/20 text-emerald-400" : pl.rating >= 7.0 ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-700/30 text-slate-400"}`}>
                                            {pl.rating.toFixed(1)}
                                          </span>
                                        </td>
                                        <td className="py-1 text-center font-bold text-slate-100">{pl.runsScored ?? 0}</td>
                                        <td className="py-1 text-center text-slate-400">{pl.ballsFaced ?? 0}</td>
                                        <td className="py-1 text-center font-mono text-cyan-400">
                                          {pl.ballsFaced && pl.runsScored ? ((pl.runsScored / pl.ballsFaced) * 100).toFixed(1) : "0.0"}
                                        </td>
                                        <td className="py-1 text-center text-amber-400 font-bold">{pl.wicketsTaken ?? 0}</td>
                                        <td className="py-1 text-center font-mono text-slate-400">{pl.economyRate?.toFixed(2) ?? "0.00"}</td>
                                      </>
                                    ) : (
                                      <>
                                        <td className="py-2 px-1 text-slate-200">{pl.name}</td>
                                        <td className="py-2 font-mono text-[10px] text-slate-400">{pl.pos}</td>
                                        <td className="py-2 text-center">
                                          <span className={`px-1.5 py-0.5 rounded font-bold font-mono text-[11px] ${pl.rating >= 8.0 ? "bg-emerald-500/20 text-emerald-400" : pl.rating >= 7.0 ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-700/30 text-slate-400"}`}>
                                            {pl.rating.toFixed(1)}
                                          </span>
                                        </td>
                                        <td className="py-2 text-center">{pl.goals}</td>
                                        <td className="py-2 text-center">{pl.assists}</td>
                                        <td className="py-2 text-center font-mono text-[11px]">{pl.passes} ({pl.passAccuracy}%)</td>
                                        <td className="py-2 text-center">{pl.tackles}</td>
                                      </>
                                    )}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          {/* Right side detailed stats heat maps rendering */}
                          <div>
                            {(() => {
                              const player = (selectedPlayerType === "home" ? selectedMatch.players.home : selectedMatch.players.away)[selectedPlayerIndex];
                              if (!player) return <p className="text-slate-500 text-xs py-4">Choose a player</p>;
                              return (
                                <div className="p-4 bg-slate-900 border border-white/5 rounded-2xl space-y-4">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <span className="text-[10px] font-bold text-cyan-400 font-mono tracking-widest uppercase">Spotlight Analytics</span>
                                      <h5 className="font-bold text-slate-100 mt-1">{player.name}</h5>
                                      <p className="text-[10px] text-slate-500">{player.pos} • {selectedPlayerType === "home" ? selectedMatch.homeTeam : selectedMatch.awayTeam}</p>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-2xl font-black text-cyan-400 font-mono">{player.rating.toFixed(1)}</div>
                                      <span className="text-[8px] text-slate-500 uppercase tracking-widest font-mono">MATCH RATING</span>
                                    </div>
                                  </div>

                                  {/* CSS Heatmap Grid pitch background */}
                                  {selectedMatch.sport === "cricket" ? (
                                    <div className="h-32 bg-slate-950 rounded-xl relative overflow-hidden border border-white/10 flex flex-col justify-between p-2">
                                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        {/* Wagon wheel circle */}
                                        <div className="w-24 h-24 border border-dashed border-white/15 rounded-full flex items-center justify-center">
                                          <div className="w-12 h-12 border border-dashed border-white/10 rounded-full"></div>
                                        </div>
                                        <div className="absolute h-full w-[1px] bg-white/5"></div>
                                        <div className="absolute w-full h-[1px] bg-white/5"></div>
                                      </div>

                                      {/* Wagon wheel hit zones or bowling pitch coordinates */}
                                      {player.pos.includes("BAT") || player.pos.includes("WK") || player.pos.includes("AR") ? (
                                        <>
                                          <div className="absolute right-[20%] top-[25%] w-6 h-6 bg-cyan-400/30 rounded-full blur-xs flex items-center justify-center text-[8px] font-bold font-mono text-cyan-200">54R</div>
                                          <div className="absolute left-[25%] bottom-[20%] w-5 h-5 bg-purple-500/30 rounded-full blur-xs flex items-center justify-center text-[8px] font-bold font-mono text-purple-200">32R</div>
                                          <div className="absolute left-[45%] top-[15%] w-8 h-8 bg-emerald-500/20 rounded-full blur-xs flex items-center justify-center text-[8px] font-bold font-sans text-emerald-300">Off Drive</div>
                                        </>
                                      ) : (
                                        <>
                                          <div className="absolute left-[45%] bottom-[25%] w-6 h-6 bg-orange-500/40 rounded-full blur-xs flex items-center justify-center text-[8px] font-bold font-mono text-amber-200">Yorker</div>
                                          <div className="absolute right-[30%] top-[40%] w-7 h-7 bg-red-500/30 rounded-full blur-xs flex items-center justify-center text-[8px] font-bold font-mono text-red-200">Good Lgh</div>
                                        </>
                                      )}

                                      <div className="z-10 text-[9px] font-mono text-cyan-400/80 bg-slate-950/80 px-2 py-0.5 rounded w-fit self-end border border-white/5">
                                        {player.pos.includes("BOWL") ? "Bowling Length Radar" : "Centurion Wagon Wheel"}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="h-32 bg-slate-950 rounded-xl relative overflow-hidden border border-white/10 pitch-grid flex flex-col justify-between p-2">
                                      <div className="absolute inset-0 border border-white/5 flex pointer-events-none">
                                        <div className="flex-1 border-r border-white/5"></div>
                                        <div className="w-10 h-16 border border-white/5 absolute top-1/2 left-0 -translate-y-1/2"></div>
                                        <div className="w-10 h-16 border border-white/5 absolute top-1/2 right-0 -translate-y-1/2"></div>
                                      </div>

                                      {/* Calculated Heat coordinate spots depending on position */}
                                      {player.pos === "GK" && (
                                        <div className="absolute left-[5%] top-[45%] w-12 h-12 bg-red-500/40 rounded-full blur-md"></div>
                                      )}
                                      {player.pos === "DF" && (
                                        <>
                                          <div className="absolute left-[20%] top-[30%] w-14 h-14 bg-amber-500/30 rounded-full blur-lg"></div>
                                          <div className="absolute left-[30%] top-[50%] w-10 h-10 bg-yellow-500/35 rounded-full blur-md"></div>
                                        </>
                                      )}
                                      {player.pos === "MF" && (
                                        <>
                                          <div className="absolute left-[40%] top-[40%] w-[70px] h-[70px] bg-cyan-500/30 rounded-full blur-xl"></div>
                                          <div className="absolute left-[60%] top-[20%] w-[50px] h-[50px] bg-cyan-400/35 rounded-full blur-lg"></div>
                                        </>
                                      )}
                                      {player.pos === "FW" && (
                                        <>
                                          <div className="absolute right-[15%] top-[40%] w-[60px] h-[60px] bg-purple-500/40 rounded-full blur-xl"></div>
                                          <div className="absolute right-[25%] top-[15%] w-10 h-10 bg-pink-500/40 rounded-full blur-lg"></div>
                                        </>
                                      )}

                                      <div className="z-10 text-[9px] font-mono text-cyan-400/80 bg-slate-950/80 px-2 py-0.5 rounded w-fit self-end border border-white/5">
                                        Tactical heatmap: Active telemetry mapping
                                      </div>
                                    </div>
                                  )}

                                  {/* Detailed performance items progress indicators */}
                                  <div className="space-y-2.5 text-xs">
                                    {selectedMatch.sport === "cricket" ? (
                                      <>
                                        <div>
                                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                                            <span>Boundary Hit Frequency Rate</span>
                                            <span className="font-bold font-mono">
                                              {player.ballsFaced ? (((player.foursCount ?? 0) + (player.sixesCount ?? 0)) / player.ballsFaced * 100).toFixed(1) : "0.0"}%
                                            </span>
                                          </div>
                                          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-cyan-400" style={{ width: `${Math.min(100, player.ballsFaced ? (((player.foursCount ?? 0) + (player.sixesCount ?? 0)) / player.ballsFaced * 100) : 0)}%` }}></div>
                                          </div>
                                        </div>

                                        <div>
                                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                                            <span>Estimated Impact Index</span>
                                            <span className="font-bold font-mono">{(player.rating * 10).toFixed(1)}%</span>
                                          </div>
                                          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500" style={{ width: `${player.rating * 10}%` }}></div>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono pt-1">
                                          <div className="p-2 bg-white/5 rounded border border-white/5">
                                            <div className="font-bold text-slate-200">{(player.foursCount ?? 0)} Fours</div>
                                            <div className="text-slate-500 text-[8px]">BOUNDARIES</div>
                                          </div>
                                          <div className="p-2 bg-white/5 rounded border border-white/5">
                                            <div className="font-bold text-slate-200">{(player.sixesCount ?? 0)} Sixes</div>
                                            <div className="text-slate-500 text-[8px]">HIGH FLYERS</div>
                                          </div>
                                        </div>
                                      </>
                                    ) : (
                                      <>
                                        <div>
                                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                                            <span>Pass Success Rate</span>
                                            <span className="font-bold">{player.passAccuracy}%</span>
                                          </div>
                                          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-cyan-400" style={{ width: `${player.passAccuracy}%` }}></div>
                                          </div>
                                        </div>

                                        <div>
                                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                                            <span>Expected Goals Contribution (xG)</span>
                                            <span className="font-bold">{player.xg.toFixed(2)} xG</span>
                                          </div>
                                          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500" style={{ width: `${Math.min(100, player.xg * 100)}%` }}></div>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono pt-1">
                                          <div className="p-2 bg-white/5 rounded border border-white/5">
                                            <div className="font-bold text-slate-200">{player.passes}</div>
                                            <div className="text-slate-500 text-[8px]">PASSES</div>
                                          </div>
                                          <div className="p-2 bg-white/5 rounded border border-white/5">
                                            <div className="font-bold text-slate-200">{player.tackles}</div>
                                            <div className="text-slate-500 text-[8px]">TACKLES</div>
                                          </div>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>

                        </div>
                      </div>

                      {/* DETAILED TIMELINE OF INGESTED MATCH EVENTS */}
                      <div className="pt-4 border-t border-white/5 space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-bold flex items-center gap-2 text-slate-200">
                            <Sliders className="w-4 h-4 text-purple-400" />
                            <span>Match Event Timeline Ingestion Stream</span>
                          </h4>
                        </div>

                        {selectedMatch.timeline.length === 0 ? (
                          <p className="text-slate-500 text-xs italic py-4">No match events logged. Try running the simulation with "Home/Away Goal" above!</p>
                        ) : (
                          <div className="relative border-l border-white/10 ml-4 pl-6 space-y-4 py-2">
                            {selectedMatch.timeline.map((evt) => (
                              <div key={evt.id} className="relative">
                                {/* Dot Indicator */}
                                <span className={`absolute -left-[30px] top-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${evt.type === "goal" ? "bg-emerald-400 text-black shadow-md shadow-emerald-400/25 animate-pulse" : evt.type === "yellow" ? "bg-yellow-400 text-black" : "bg-slate-700 text-white"}`}>
                                  {evt.type === "goal" ? "⚽" : "●"}
                                </span>
                                
                                <div className="text-xs">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-cyan-400 font-extrabold">{evt.minute}'</span>
                                    <span className="font-bold text-slate-100 uppercase">{evt.type}</span>
                                    <span className="text-slate-400">•</span>
                                    <span className="font-semibold text-slate-200">{evt.player}</span>
                                    <span className="text-[10px] text-slate-500 italic">({evt.team === "home" ? selectedMatch.homeTeam : selectedMatch.awayTeam})</span>
                                  </div>
                                  <p className="text-slate-400 mt-1">{evt.detail}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                </div>
              )}

              {/* TAB 2: Tactical Heatmaps Spotlight Center */}
              {activeTab === "players" && (
                <div id="view-spotlight-content" className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-cyan-400" />
                      <span>Elite Player Spotlights Analyzer</span>
                    </h2>
                    <p className="text-xs text-slate-400">Comparing statistics, metrics, radar coordinates and positional heatmap layers built from historical models.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    
                    {/* Spotlight Card 1 - Martin Ødegaard */}
                    <div className="bg-slate-900/60 p-6 rounded-3xl border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-red-600/20 text-red-400 rounded-2xl flex items-center justify-center text-lg font-bold border border-red-500/20">MØ</div>
                          <div>
                            <h3 className="font-bold text-slate-100 text-sm">Martin Ødegaard</h3>
                            <span className="text-[10px] text-slate-500 font-mono">MIDFIELDER • ARSENAL</span>
                          </div>
                        </div>
                        <span className="text-xl font-bold font-mono text-emerald-400">8.5</span>
                      </div>

                      <div className="h-28 bg-[#040814]/80 rounded-xl relative overflow-hidden border border-white/5 pitch-grid">
                        <div className="absolute right-[25%] top-[35%] w-16 h-16 bg-cyan-400/40 rounded-full blur-xl animate-pulse"></div>
                        <div className="absolute bottom-[20%] left-[30%] w-10 h-10 bg-emerald-500/30 rounded-full blur-lg"></div>
                        <span className="absolute bottom-2 left-2 text-[9px] font-mono text-cyan-400/60 bg-black/40 px-1 rounded">Zone: Right Halfspace (Central Box entry)</span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between"><span>Passes Completed (Accuracy)</span><span className="font-bold">51 (88%)</span></div>
                        <div className="flex justify-between"><span>Expected Assist Ratio (xA)</span><span className="font-bold font-mono text-cyan-400">0.42</span></div>
                        <div className="flex justify-between"><span>Recovered Balls count</span><span className="font-bold">6</span></div>
                        <div className="flex justify-between"><span>Active Distance Covered</span><span className="font-bold">11.2 km</span></div>
                      </div>
                    </div>

                    {/* Spotlight Card 2 - Cole Palmer */}
                    <div className="bg-slate-900/60 p-6 rounded-3xl border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center text-lg font-bold border border-blue-500/20">CP</div>
                          <div>
                            <h3 className="font-bold text-slate-100 text-sm">Cole Palmer</h3>
                            <span className="text-[10px] text-slate-500 font-mono">MIDFIELDER • CHELSEA</span>
                          </div>
                        </div>
                        <span className="text-xl font-bold font-mono text-emerald-400">8.1</span>
                      </div>

                      <div className="h-28 bg-[#040814]/80 rounded-xl relative overflow-hidden border border-white/5 pitch-grid">
                        <div className="absolute right-[20%] top-[20%] w-14 h-14 bg-purple-500/40 rounded-full blur-xl animate-pulse"></div>
                        <div className="absolute bottom-[30%] right-[40%] w-8 h-8 bg-blue-500/30 rounded-full blur-md"></div>
                        <span className="absolute bottom-2 left-2 text-[9px] font-mono text-cyan-400/60 bg-black/40 px-1 rounded">Zone: Right Wing cut-in triangles</span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between"><span>Passes Completed (Accuracy)</span><span className="font-bold">42 (83%)</span></div>
                        <div className="flex justify-between"><span>Shots taken (On Target)</span><span className="font-bold font-mono text-purple-400">4 (3)</span></div>
                        <div className="flex justify-between"><span>Dribbles Success rate</span><span className="font-bold">75%</span></div>
                        <div className="flex justify-between"><span>Chances created</span><span className="font-bold text-purple-400">3</span></div>
                      </div>
                    </div>

                    {/* Spotlight Card 3 - Lamine Yamal */}
                    <div className="bg-slate-900/60 p-6 rounded-3xl border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-amber-600/20 text-amber-400 rounded-2xl flex items-center justify-center text-lg font-bold border border-amber-500/20">LY</div>
                          <div>
                            <h3 className="font-bold text-slate-100 text-sm">Lamine Yamal</h3>
                            <span className="text-[10px] text-slate-500 font-mono">FORWARD • BARCELONA</span>
                          </div>
                        </div>
                        <span className="text-xl font-bold font-mono text-emerald-400">8.4</span>
                      </div>

                      <div className="h-28 bg-[#040814]/80 rounded-xl relative overflow-hidden border border-white/5 pitch-grid">
                        <div className="absolute right-[15%] top-[15%] w-16 h-16 bg-pink-500/45 rounded-full blur-xl animate-pulse"></div>
                        <span className="absolute bottom-2 left-2 text-[9px] font-mono text-cyan-400/60 bg-black/40 px-1 rounded">Zone: Wide flank line-stretching limits</span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between"><span>Passes Completed (Accuracy)</span><span className="font-bold">39 (85%)</span></div>
                        <div className="flex justify-between"><span>Expected Goals (xG)</span><span className="font-bold font-mono text-cyan-400">0.58</span></div>
                        <div className="flex justify-between"><span>Line Dribble Breaks</span><span className="font-bold">6</span></div>
                        <div className="flex justify-between"><span>Match Key Interceptions</span><span className="font-bold">2</span></div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 3: Fantasy Sports Assistant Panel */}
              {activeTab === "fantasy" && (
                <div id="view-fantasy-content" className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      <span>Fantasy Sports Assistant Intelligence</span>
                    </h2>
                    <p className="text-xs text-slate-400">Advanced squad optimizer, low-risk captain models and differential selections calculated from raw form ratios.</p>
                  </div>

                  {/* Top Advice banner */}
                  <div className="bg-gradient-to-br from-purple-950/20 via-slate-900 to-[#020408] border border-purple-500/20 rounded-3xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 bg-purple-500/15 rounded-bl-2xl text-[9px] font-mono font-bold tracking-widest text-purple-400 uppercase">
                      Recommended Captains & differentials
                    </div>

                    <div className="max-w-2xl space-y-4">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-yellow-400" />
                        <h3 className="text-sm font-bold uppercase text-slate-200">Fantasy Gameweek 36 Intelligence Brief</h3>
                      </div>
                      
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Our Scikit-Learn predictions modeled that the Arsenal vs Chelsea matchup holds high transition likelihoods. Due to Cole Palmer’s active penalty duties and Martin Ødegaard’s increased central progression rating, both constitute baseline captains.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                          <span className="text-[9px] text-[#00d2ff] font-bold uppercase tracking-widest">Captain Selection</span>
                          <p className="text-xs font-bold text-slate-100 mt-1">Martin Ødegaard (8.5)</p>
                          <span className="text-[9px] text-slate-500">Predicted xG + Assist rating 82%</span>
                        </div>

                        <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                          <span className="text-[9px] text-purple-400 font-bold uppercase tracking-widest">Differential Selection</span>
                          <p className="text-xs font-bold text-slate-100 mt-1">Raphinha Dias (8.0)</p>
                          <span className="text-[9px] text-slate-500">Under-the-radar set-piece taker</span>
                        </div>

                        <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                          <span className="text-[9px] text-yellow-400 font-bold uppercase tracking-widest font-mono">Risk evaluation</span>
                          <p className="text-xs font-bold text-slate-100 mt-1">Extremely Low Volatility</p>
                          <span className="text-[9px] text-slate-500">High stability for double assets</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Suggestion complete team draft matrix */}
                  <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 space-y-4">
                    <h3 className="text-sm font-bold text-slate-200">Suggested Optimal Dream Squad Lineup</h3>
                    <p className="text-xs text-slate-400">Algorithmic selection maximizing points projection under standard fantasy budget limits.</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      <div className="p-4 bg-[#0a0f21] border border-cyan-500/15 rounded-2xl relative">
                        <span className="text-[9px] font-mono text-cyan-400 block uppercase">GOALKEEPER</span>
                        <h4 className="font-bold text-xs text-slate-200 mt-1">David Raya</h4>
                        <span className="text-[10px] text-slate-500">Arsenal • Cost: 5.5m</span>
                      </div>

                      <div className="p-4 bg-[#0a0f21] border border-cyan-500/15 rounded-2xl relative">
                        <span className="text-[9px] font-mono text-cyan-400 block uppercase">DEFENDER</span>
                        <h4 className="font-bold text-xs text-slate-200 mt-1">Dani Carvajal</h4>
                        <span className="text-[10px] text-slate-500">Real Madrid • Cost: 6.0m</span>
                      </div>

                      <div className="p-4 bg-[#0a0f21] border border-cyan-500/15 rounded-2xl relative">
                        <span className="text-[9px] font-mono text-cyan-400 block uppercase">MIDFIELDER</span>
                        <h4 className="font-bold text-xs text-cyan-400 mt-1">✦ Martin Ødegaard</h4>
                        <span className="text-[10px] text-slate-500">Arsenal • Cost: 8.5m</span>
                      </div>

                      <div className="p-4 bg-[#0a0f21] border border-cyan-500/15 rounded-2xl relative">
                        <span className="text-[9px] font-mono text-cyan-400 block uppercase">FORWARD</span>
                        <h4 className="font-bold text-xs text-slate-200 mt-1">Kylian Mbappé</h4>
                        <span className="text-[10px] text-slate-500">Real Madrid • Cost: 11.5m</span>
                      </div>

                    </div>
                  </div>

                </div>
              )}

              {/* TAB 4: Academic deliverables Package Explorer */}
              {activeTab === "deliverables" && (
                <div id="view-deliverables-content" className="space-y-6 flex-1 flex flex-col">
                  
                  {/* Tabs header */}
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    <div>
                      <h2 className="text-lg font-bold flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-cyan-400" />
                        <span>Academic Package Deliverables & Flutter Source Code</span>
                      </h2>
                      <p className="text-xs text-slate-400">Inspect the complete Flutter application source, backend structures, academic slide structures, and viva answers.</p>
                    </div>

                    {/* Deliverable categories picker */}
                    <div className="flex flex-wrap gap-1.5 bg-slate-900/60 p-1 rounded-2xl">
                      <button 
                        onClick={() => {
                          setDeliverableCategory("flutter");
                          setCurrentCodeFile(FLUTTER_DELIVERABLES[0]);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${deliverableCategory === "flutter" ? "bg-cyan-500 text-black shadow" : "text-slate-400 hover:text-slate-200"}`}
                      >
                        Flutter Source Code
                      </button>
                      <button 
                        onClick={() => {
                          setDeliverableCategory("backend");
                          setCurrentCodeFile(BACKEND_DELIVERABLES[0]);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${deliverableCategory === "backend" ? "bg-cyan-500 text-black shadow" : "text-slate-400 hover:text-slate-200"}`}
                      >
                        Backend & Models
                      </button>
                      <button 
                        onClick={() => setDeliverableCategory("viva")}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${deliverableCategory === "viva" ? "bg-cyan-500 text-black shadow" : "text-slate-400 hover:text-slate-200"}`}
                      >
                        Viva Q&A
                      </button>
                      <button 
                        onClick={() => setDeliverableCategory("slides")}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${deliverableCategory === "slides" ? "bg-cyan-500 text-black shadow" : "text-slate-400 hover:text-slate-200"}`}
                      >
                        PPT Slides
                      </button>
                      <button 
                        onClick={() => setDeliverableCategory("deploy")}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${deliverableCategory === "deploy" ? "bg-cyan-500 text-black shadow" : "text-slate-400 hover:text-slate-200"}`}
                      >
                        Deployment Guide
                      </button>
                    </div>
                  </div>

                  {/* Render Code and models files with sidebar selection */}
                  {(deliverableCategory === "flutter" || deliverableCategory === "backend") && (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 items-stretch min-h-[450px]">
                      
                      {/* Files list Side panel */}
                      <div className="bg-[#0b0f1e] rounded-2xl border border-white/5 p-3 sm:p-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 lg:space-y-2 lg:col-span-1 min-w-0 max-w-full scrollbar-none">
                        <span className="text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest font-mono block mb-0 lg:mb-2 self-center lg:self-start shrink-0 hidden sm:inline lg:block">Package Files</span>
                        {(deliverableCategory === "flutter" ? FLUTTER_DELIVERABLES : BACKEND_DELIVERABLES).map((fd, ind) => (
                          <button
                            key={ind}
                            onClick={() => setCurrentCodeFile(fd)}
                            className={`shrink-0 w-52 sm:w-60 lg:w-full text-left p-2.5 sm:p-3 rounded-xl transition-all border text-xs relative flex items-start gap-2 ${currentCodeFile?.filename === fd.filename ? "bg-cyan-950/40 border-cyan-500/30 text-white font-bold" : "bg-transparent border-transparent hover:bg-white/5 text-slate-400"}`}
                          >
                            <FileCode className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <div className="overflow-hidden min-w-0 flex-1">
                              <div className="truncate font-mono text-[10px] sm:text-[11px]">{fd.filename.split('/').pop()}</div>
                              <p className="text-[9px] sm:text-[10px] text-slate-500 truncate mt-0.5 sm:mt-1">{fd.title}</p>
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Code preview area */}
                      <div className="lg:col-span-3 bg-slate-950/80 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col relative overflow-hidden">
                        {currentCodeFile ? (
                          <>
                            <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
                              <div>
                                <span className="text-[10px] font-mono text-cyan-400 uppercase">{currentCodeFile.title}</span>
                                <h4 className="font-mono text-xs text-slate-200 mt-0.5">{currentCodeFile.filename}</h4>
                              </div>
                              <div className="flex items-center gap-2">
                                {copiedNotification === currentCodeFile.filename && (
                                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider font-mono animate-fade">Copied!</span>
                                )}
                                <button
                                  onClick={() => handleCopyCode(currentCodeFile.content)}
                                  className="p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 text-slate-300 transition-colors flex items-center gap-1.5 text-xs font-mono cursor-pointer"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Code</span>
                                </button>
                              </div>
                            </div>
                            
                            <p className="text-[11px] text-slate-400 bg-slate-900/60 p-3 rounded-lg leading-relaxed mb-4">
                              {currentCodeFile.description}
                            </p>

                            <pre className="flex-1 bg-[#020408] rounded-xl p-4 overflow-auto text-[11px] font-mono text-slate-300 leading-relaxed max-h-[350px]">
                              <code>{currentCodeFile.content}</code>
                            </pre>
                          </>
                        ) : (
                          <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">Select a package file to view code.</div>
                        )}
                      </div>

                    </div>
                  )}

                  {/* Render Slide Structures */}
                  {deliverableCategory === "slides" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {ACADEMIC_DOCS.pptSlides.map((sh, sIdx) => (
                        <div key={sIdx} className="bg-[#0b0f1e] rounded-2xl border border-white/5 p-6 space-y-4 shadow-lg">
                          <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest font-extrabold pb-0.5">SLIDE {sh.slide}</span>
                            <span className="text-xs text-slate-500">SportVision Deck</span>
                          </div>
                          <div>
                            <h3 className="font-extrabold text-sm text-slate-200">{sh.title}</h3>
                            <p className="text-[10px] text-purple-400 uppercase font-mono mt-0.5">{sh.agenda}</p>
                          </div>
                          
                          <ul className="list-disc pl-4 text-xs text-slate-400 space-y-2 leading-relaxed">
                            {sh.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Render Viva Q & A Answers */}
                  {deliverableCategory === "viva" && (
                    <div className="bg-[#0b0f1e] rounded-2xl border border-white/5 p-6 space-y-6">
                      <div className="border-b border-white/5 pb-2">
                        <h3 className="text-base font-extrabold text-slate-200">Viva Examination Preparation Guide</h3>
                        <p className="text-[11px] text-slate-500">Expert responses to critical software audit questions about databases, high frequencies, and AI.</p>
                      </div>

                      <div className="space-y-4">
                        {ACADEMIC_DOCS.vivaQuestions.map((vq, vIdx) => (
                          <div key={vIdx} className="p-4 bg-[#020408] rounded-xl border border-white/5 space-y-2">
                            <div className="flex items-start gap-2 text-xs">
                              <span className="px-2 py-0.5 bg-cyan-400 text-black font-extrabold font-mono rounded">Q</span>
                              <span className="font-bold text-slate-100">{vq.q}</span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed pl-2 border-l border-white/10 mt-1">
                              <span className="px-2 py-0.5 bg-white/10 text-slate-300 font-bold font-mono rounded shrink-0">A</span>
                              <p className="pt-0.5 text-[11px] text-slate-300">{vq.a}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Render Deployment Guide */}
                  {deliverableCategory === "deploy" && (
                    <div className="bg-slate-950 border border-white/10 rounded-2xl p-6 space-y-4">
                      <div className="pb-3 border-b border-white/5">
                        <h3 className="text-base font-extrabold text-slate-200">System Deployment & Orchestration Guide</h3>
                        <p className="text-xs text-slate-400">Step by step roadmap to deploy the backend docker, Atlas schemas, and Flutter configurations.</p>
                      </div>

                      <pre className="bg-[#020408] p-4 rounded-xl overflow-auto text-[11px] font-mono text-slate-300 leading-relaxed max-h-[350px]">
                        <code>{ACADEMIC_DOCS.deploymentGuide}</code>
                      </pre>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 5: Secure Database Administrator Management Terminal */}
              {activeTab === "admin" && (
                <div id="view-admin-content" className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold flex items-center gap-2">
                      <Shield className="w-5 h-5 text-purple-400" />
                      <span>Administrative Registry Access Panel</span>
                    </h2>
                    <p className="text-xs text-slate-400">Managing user metadata, authentication roles, access metrics and tracking general telemetry registers in real-time.</p>
                  </div>

                  {/* Form to insert new User */}
                  <div className="bg-slate-900/60 border border-white/5 p-6 rounded-3xl">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-4">Grant Analytical Clearances</h3>
                    
                    <form onSubmit={handleAddAdmin} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5" htmlFor="admin-email">Admin Email Address</label>
                        <input
                          id="admin-email"
                          type="email"
                          placeholder="analyst.user@club.com"
                          className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                          value={newAdminEmail}
                          onChange={(e) => setNewAdminEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5" htmlFor="admin-role-select">Access Permissions Role</label>
                        <select
                          id="admin-role-select"
                          className="w-full bg-slate-950 border border-white/10 rounded-xl px-2 py-2 text-xs text-slate-200 focus:outline-none"
                          value={newAdminRole}
                          onChange={(e) => setNewAdminRole(e.target.value)}
                        >
                          <option value="Super Admin">Super Admin</option>
                          <option value="Coach / Tactical Analyst">Coach / Tactical Analyst</option>
                          <option value="Professional Scout">Professional Scout</option>
                          <option value="Fantasy Pro Player">Fantasy Pro Player</option>
                        </select>
                      </div>

                      <button
                        id="btn-add-admin-submit"
                        type="submit"
                        className="py-2.5 px-4 bg-purple-500 hover:bg-purple-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Provision Credentials</span>
                      </button>
                    </form>
                  </div>

                  {/* Users Admin Table */}
                  <div className="bg-[#0b0f1e] rounded-3xl border border-white/5 p-6">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono block mb-4">Live Database Registrations</span>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead>
                          <tr className="border-b border-white/10 font-mono text-[9px] uppercase tracking-wider text-slate-500">
                            <th className="py-2">Registry User Email</th>
                            <th className="py-2">Designation Level</th>
                            <th className="py-2">Access Status</th>
                            <th className="py-2">Join Timestamp</th>
                            <th className="py-2 text-right">Operational Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {adminsList.map((admin) => (
                            <tr key={admin.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                              <td className="py-3 font-mono text-[11px] text-slate-200">{admin.email}</td>
                              <td className="py-3">
                                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold text-[9px]">
                                  {admin.role}
                                </span>
                              </td>
                              <td className="py-3">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold ${admin.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                                  <span className={`w-1 h-1 rounded-full ${admin.status === "Active" ? "bg-emerald-400" : "bg-red-400"}`}></span>
                                  {admin.status}
                                </span>
                              </td>
                              <td className="py-3 text-slate-500 text-[10px] font-mono">{admin.joinDate}</td>
                              <td className="py-3 text-right">
                                <div className="flex justify-end gap-2">
                                  <button
                                    id={`lock-toggle-${admin.id}`}
                                    onClick={() => handleToggleAdminStatus(admin.id, admin.email)}
                                    className={`p-1.5 rounded hover:bg-white/10 border border-transparent hover:border-white/10 transition-all ${admin.status === "Active" ? "text-amber-400" : "text-emerald-400"}`}
                                    title={admin.status === "Active" ? "Suspend Account" : "Activate Account"}
                                  >
                                    {admin.status === "Active" ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                                  </button>
                                  <button
                                    id={`delete-user-${admin.id}`}
                                    onClick={() => handleDeleteAdmin(admin.id, admin.email)}
                                    className="p-1.5 rounded hover:bg-red-500/20 text-red-400 transition-colors"
                                    title="Purge completely from server database"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* Real-time Telemetry footer */}
          <footer className="mt-auto py-4 px-8 border-t border-white/5 bg-black/30 text-center text-[10px] text-slate-500 font-mono">
            <span>© 2026 SportVision AI. Powered by Google AI Studio Cog-Engine. Platform is running in persistent sandbox context.</span>
          </footer>

        </main>

      </div>

      {showSettingsModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-slate-900 border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] glass-panel-glow text-left">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
              <div>
                <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                  <Settings className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>{t("settingsTitle")}</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-md">{t("settingsSub")}</p>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
              {/* Teams List Grid */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">{t("favesHeading")}</h3>
                <p className="text-slate-400 text-xs mb-4">
                  {language === "tanglish"
                    ? "Namma team updates-a mattum clean-a track panna favorite team checklist activate pannunga."
                    : "Check teams you want to mark as your favorites. You'll receive real-time goal, start, and news alerts specifically for these teams."}
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {teamSettings.map((setting, idx) => {
                    const teamLogo = setting.team === "Arsenal" ? "🔴" :
                                     setting.team === "Chelsea" ? "🔵" :
                                     setting.team === "Real Madrid" ? "⚪" :
                                     setting.team === "Barcelona" ? "🔵🔴" :
                                     setting.team === "India" ? "🇮🇳" :
                                     setting.team === "Pakistan" ? "🇵🇰" :
                                     setting.team === "Australia" ? "🇦🇺" : "⚽";
                    return (
                      <button
                        key={setting.team}
                        onClick={() => {
                          const next = [...teamSettings];
                          next[idx].isFavorite = !next[idx].isFavorite;
                          if (next[idx].isFavorite) {
                            next[idx].goalAlerts = true;
                            next[idx].matchStart = true;
                            next[idx].lineupNews = true;
                          } else {
                            next[idx].goalAlerts = false;
                            next[idx].matchStart = false;
                            next[idx].lineupNews = false;
                          }
                          setTeamSettings(next);
                        }}
                        className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                          setting.isFavorite
                            ? "bg-gradient-to-br from-cyan-500/15 to-blue-500/5 border-cyan-400/40 text-white shadow-lg shadow-cyan-500/5 font-bold"
                            : "bg-slate-950/40 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="text-sm shrink-0">{teamLogo}</span>
                          <span className="truncate text-xs">{setting.team}</span>
                        </div>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                          setting.isFavorite ? "border-cyan-400 bg-cyan-400/20 text-cyan-400" : "border-slate-600"
                        }`}>
                          {setting.isFavorite && <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Favorite Teams Granular Alert Settings */}
              {teamSettings.some(s => s.isFavorite) ? (
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#00d2ff]">{t("alertCategoriesHeading")}</h3>
                  
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {teamSettings.filter(s => s.isFavorite).map((setting) => {
                      const globalIdx = teamSettings.findIndex(s => s.team === setting.team);
                      const teamLogo = setting.team === "Arsenal" ? "🔴" :
                                       setting.team === "Chelsea" ? "🔵" :
                                       setting.team === "Real Madrid" ? "⚪" :
                                       setting.team === "Barcelona" ? "🔵🔴" :
                                       setting.team === "India" ? "🇮🇳" :
                                       setting.team === "Pakistan" ? "🇵🇰" :
                                       setting.team === "Australia" ? "🇦🇺" : "⚽";
                      return (
                        <div key={setting.team} className="p-4 bg-slate-950/60 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            <span className="text-lg shrink-0">{teamLogo}</span>
                            <div className="min-w-0 truncate">
                              <div className="font-bold text-white text-xs truncate">{setting.team}</div>
                              <div className="text-[9px] text-slate-500 uppercase tracking-wider font-mono">Custom Alerts Active</div>
                            </div>
                          </div>

                          {/* Checkbox columns */}
                          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                            {/* Goals alert toggle */}
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={setting.goalAlerts}
                                onChange={(e) => {
                                  const next = [...teamSettings];
                                  next[globalIdx].goalAlerts = e.target.checked;
                                  setTeamSettings(next);
                                }}
                                className="sr-only peer"
                              />
                              <div className="w-8 h-4.5 bg-slate-800 rounded-full relative peer peer-checked:bg-cyan-400 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-slate-300 after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:after:translate-x-3.5 peer-checked:after:bg-black"></div>
                              <span className="text-[10px] font-medium text-slate-300">
                                {setting.team === "India" || setting.team === "Pakistan" || setting.team === "Australia" ? "Wickets" : "Goals"}
                              </span>
                            </label>

                            {/* Match Start alerts */}
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={setting.matchStart}
                                onChange={(e) => {
                                  const next = [...teamSettings];
                                  next[globalIdx].matchStart = e.target.checked;
                                  setTeamSettings(next);
                                }}
                                className="sr-only peer"
                              />
                              <div className="w-8 h-4.5 bg-slate-800 rounded-full relative peer peer-checked:bg-cyan-400 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-slate-300 after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:after:translate-x-3.5 peer-checked:after:bg-black"></div>
                              <span className="text-[10px] font-medium text-slate-300">Kickoff</span>
                            </label>

                            {/* Lineup releases */}
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={setting.lineupNews}
                                onChange={(e) => {
                                  const next = [...teamSettings];
                                  next[globalIdx].lineupNews = e.target.checked;
                                  setTeamSettings(next);
                                }}
                                className="sr-only peer"
                              />
                              <div className="w-8 h-4.5 bg-slate-800 rounded-full relative peer peer-checked:bg-cyan-400 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-slate-300 after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:after:translate-x-3.5 peer-checked:after:bg-black"></div>
                              <span className="text-[10px] font-medium text-slate-300">Squad</span>
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-6 bg-slate-950/30 border border-white/5 rounded-2xl text-center space-y-2">
                  <span className="text-lg">🛎️</span>
                  <p className="text-slate-400 text-xs">
                    {language === "tanglish"
                      ? "Checkboxes select panna dynamic notification settings inga display aagum!"
                      : "Please highlight at least one team above to customize team-specific alert policies."}
                  </p>
                </div>
              )}

              {/* Interactive push testing panel */}
              <div className="pt-4 border-t border-white/5 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 inline animate-pulse text-purple-400" />
                  <span>{t("simulateAlertsHeader")}</span>
                </h3>
                <p className="text-slate-400 text-[11px]">
                  {language === "tanglish"
                    ? "Interactive-ah alerts trigger panni paarunga! Active configurations block / pass andha update details clean-a theriya."
                    : "Immediately dispatch mock alert payloads below to verify if your custom filters block or allow targeted alerts."}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => triggerSpecificMockNotification("Goal Alert ⚽", "GOAL! Arsenal 3-1 Chelsea. Declan Rice assist path-la Martin Ødegaard header scoring outstanding!", "goal", "Arsenal")}
                    className="p-2 bg-slate-950 border border-white/10 hover:border-cyan-400/50 text-cyan-300 hover:text-white text-[10px] sm:text-xs rounded-xl transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>🔴 Arsenal Goal Alert</span>
                    <span className="text-[9px] bg-slate-950 border border-cyan-400/20 px-1.5 py-0.5 rounded text-cyan-300 font-mono">Test</span>
                  </button>
                  <button
                    onClick={() => triggerSpecificMockNotification("Squad Lineup 📋", "Cole Palmer and Marc Cucurella both secured starter statuses for London Derby matchup!", "lineup", "Chelsea")}
                    className="p-2 bg-slate-950 border border-white/10 hover:border-blue-400/50 text-blue-300 hover:text-white text-[10px] sm:text-xs rounded-xl transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>🔵 Chelsea Lineup Alert</span>
                    <span className="text-[9px] bg-slate-950 border border-blue-400/20 px-1.5 py-0.5 rounded text-blue-300 font-mono">Test</span>
                  </button>
                  <button
                    onClick={() => triggerSpecificMockNotification("Wickets Alert 🏏", "WICKET! Jasprit Bumrah takes a magnificent 3-wicket opening spell for India!", "goal", "India")}
                    className="p-2 bg-slate-950 border border-white/10 hover:border-emerald-400/50 text-emerald-300 hover:text-white text-[10px] sm:text-xs rounded-xl transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>🇮🇳 India Wicket Alert</span>
                    <span className="text-[9px] bg-slate-950 border border-emerald-400/20 px-1.5 py-0.5 rounded text-emerald-300 font-mono">Test</span>
                  </button>
                  <button
                    onClick={() => triggerSpecificMockNotification("Match Start ⏳", "The cricket final showdown between India and Australia has kicked off today!", "start", "Australia")}
                    className="p-2 bg-slate-950 border border-white/10 hover:border-amber-400/50 text-amber-300 hover:text-white text-[10px] sm:text-xs rounded-xl transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>🇦🇺 Australia Match Start Alert</span>
                    <span className="text-[9px] bg-slate-950 border border-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 font-mono">Test</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-white/5 bg-black/40 flex justify-between items-center shrink-0">
              <button
                onClick={() => {
                  setTeamSettings(DEFAULT_SETTINGS);
                  localStorage.setItem("sportvision_team_settings_v2", JSON.stringify(DEFAULT_SETTINGS));
                  pushNotification("Settings Reset 🛠️", "Restored standard default notification configurations successfully.", "general", true);
                }}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-xs rounded-xl font-mono transition-all cursor-pointer"
              >
                Reset Defaults
              </button>
              <button
                onClick={() => {
                  localStorage.setItem("sportvision_team_settings_v2", JSON.stringify(teamSettings));
                  setShowSettingsModal(false);
                  pushNotification(
                    language === "tanglish" ? "Settings Saved-u! ✅" : "Settings Saved!",
                    language === "tanglish"
                      ? "Unga notification settings perfectly configured & saved pannaachu."
                      : "Your granular sports preference matrices have been fully synchronized.",
                    "general",
                    true
                  );
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-200 cursor-pointer"
              >
                {t("saveSettingsBtn")}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
