import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Global fixtures data feed (Initial seed)
const fixtures = [
  {
    id: "match-1",
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    homeLogo: "🔴",
    awayLogo: "🔵",
    status: "LIVE",
    minute: 68,
    homeScore: 2,
    awayScore: 1,
    league: "Premier League",
    venue: "Emirates Stadium, London",
    referee: "Michael Oliver",
    attendance: "60,241",
    possession: { home: 54, away: 46 },
    shots: { home: 14, away: 9 },
    shotsOnTarget: { home: 6, away: 4 },
    xg: { home: 1.84, away: 1.15 },
    passes: { home: 489, away: 412 },
    passAccuracy: { home: 86, away: 81 },
    fouls: { home: 8, away: 11 },
    yellowCards: { home: 1, away: 3 },
    redCards: { home: 0, away: 0 },
    corners: { home: 5, away: 3 },
    saves: { home: 3, away: 4 },
    timeline: [
      { id: "e1", minute: 12, type: "goal", team: "home", player: "Martin Ødegaard", detail: "Assist by Bukayo Saka", isKey: true },
      { id: "e2", minute: 28, type: "yellow", team: "away", player: "Enzo Fernández", detail: "Tactical foul", isKey: false },
      { id: "e3", minute: 41, type: "goal", team: "away", player: "Cole Palmer", detail: "Penalty Goal", isKey: true },
      { id: "e4", minute: 45, type: "yellow", team: "home", player: "William Saliba", detail: "Argument", isKey: false },
      { id: "e5", minute: 57, type: "goal", team: "home", player: "Kai Havertz", detail: "Header from corner", isKey: true },
      { id: "e6", minute: 61, type: "yellow", team: "away", player: "Moisés Caicedo", detail: "Late challenge", isKey: false }
    ],
    players: {
      home: [
        { name: "David Raya", pos: "GK", rating: 7.2, goals: 0, assists: 0, passes: 31, passAccuracy: 78, tackles: 0, xg: 0 },
        { name: "Ben White", pos: "DF", rating: 7.4, goals: 0, assists: 0, passes: 48, passAccuracy: 88, tackles: 3, xg: 0.05 },
        { name: "William Saliba", pos: "DF", rating: 6.9, goals: 0, assists: 0, passes: 54, passAccuracy: 92, tackles: 2, xg: 0 },
        { name: "Gabriel Magalhães", pos: "DF", rating: 7.3, goals: 0, assists: 0, passes: 51, passAccuracy: 90, tackles: 1, xg: 0.1 },
        { name: "Jurriën Timber", pos: "DF", rating: 7.1, goals: 0, assists: 0, passes: 42, passAccuracy: 85, tackles: 2, xg: 0 },
        { name: "Declan Rice", pos: "MF", rating: 7.8, goals: 0, assists: 0, passes: 59, passAccuracy: 89, tackles: 4, xg: 0.08 },
        { name: "Thomas Partey", pos: "MF", rating: 7.2, goals: 0, assists: 0, passes: 45, passAccuracy: 84, tackles: 1, xg: 0.02 },
        { name: "Martin Ødegaard", pos: "MF", rating: 8.5, goals: 1, assists: 0, passes: 51, passAccuracy: 88, tackles: 1, xg: 0.42 },
        { name: "Bukayo Saka", pos: "FW", rating: 8.2, goals: 0, assists: 1, passes: 38, passAccuracy: 82, tackles: 1, xg: 0.35 },
        { name: "Kai Havertz", pos: "FW", rating: 8.0, goals: 1, assists: 0, passes: 29, passAccuracy: 79, tackles: 0, xg: 0.68 },
        { name: "Gabriel Martinelli", pos: "FW", rating: 7.0, goals: 0, assists: 0, passes: 25, passAccuracy: 76, tackles: 1, xg: 0.14 }
      ],
      away: [
        { name: "Robert Sánchez", pos: "GK", rating: 6.8, goals: 0, assists: 0, passes: 28, passAccuracy: 71, tackles: 0, xg: 0 },
        { name: "Malo Gusto", pos: "DF", rating: 7.1, goals: 0, assists: 0, passes: 39, passAccuracy: 82, tackles: 4, xg: 0.02 },
        { name: "Wesley Fofana", pos: "DF", rating: 6.5, goals: 0, assists: 0, passes: 42, passAccuracy: 85, tackles: 2, xg: 0.05 },
        { name: "Levi Colwill", pos: "DF", rating: 6.8, goals: 0, assists: 0, passes: 46, passAccuracy: 87, tackles: 1, xg: 0.02 },
        { name: "Marc Cucurella", pos: "DF", rating: 7.0, goals: 0, assists: 0, passes: 38, passAccuracy: 84, tackles: 3, xg: 0 },
        { name: "Moisés Caicedo", pos: "MF", rating: 7.2, goals: 0, assists: 0, passes: 49, passAccuracy: 86, tackles: 5, xg: 0.05 },
        { name: "Enzo Fernández", pos: "MF", rating: 6.7, goals: 0, assists: 0, passes: 44, passAccuracy: 81, tackles: 2, xg: 0.1 },
        { name: "Cole Palmer", pos: "MF", rating: 8.1, goals: 1, assists: 0, passes: 42, passAccuracy: 83, tackles: 1, xg: 0.65 },
        { name: "Noni Madueke", pos: "FW", rating: 6.9, goals: 0, assists: 0, passes: 23, passAccuracy: 78, tackles: 1, xg: 0.12 },
        { name: "Nicolas Jackson", pos: "FW", rating: 6.6, goals: 0, assists: 0, passes: 18, passAccuracy: 72, tackles: 0, xg: 0.14 },
        { name: "Jadon Sancho", pos: "FW", rating: 7.0, goals: 0, assists: 0, passes: 27, passAccuracy: 80, tackles: 1, xg: 0.05 }
      ]
    },
    form: { home: ["W", "D", "W", "W", "L"], away: ["D", "W", "L", "W", "W"] },
    h2h: { homeWins: 82, awayWins: 66, draws: 59 }
  },
  {
    id: "match-2",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeLogo: "⚪",
    awayLogo: "👑",
    status: "UPCOMING",
    minute: 0,
    homeScore: 0,
    awayScore: 0,
    league: "La Liga",
    venue: "Santiago Bernabéu, Madrid",
    referee: "Jesús Gil Manzano",
    attendance: "81,044",
    possession: { home: 50, away: 50 },
    shots: { home: 0, away: 0 },
    shotsOnTarget: { home: 0, away: 0 },
    xg: { home: 0.0, away: 0.0 },
    passes: { home: 0, away: 0 },
    passAccuracy: { home: 0, away: 0 },
    fouls: { home: 0, away: 0 },
    yellowCards: { home: 0, away: 0 },
    redCards: { home: 0, away: 0 },
    corners: { home: 0, away: 0 },
    saves: { home: 0, away: 0 },
    timeline: [],
    players: {
      home: [
        { name: "Thibaut Courtois", pos: "GK", rating: 7.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Dani Carvajal", pos: "DF", rating: 7.1, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Éder Militão", pos: "DF", rating: 7.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Antonio Rüdiger", pos: "DF", rating: 7.2, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Ferland Mendy", pos: "DF", rating: 6.9, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Federico Valverde", pos: "MF", rating: 7.5, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Aurélien Tchouaméni", pos: "MF", rating: 7.1, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Jude Bellingham", pos: "MF", rating: 7.9, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Rodrygo Goes", pos: "FW", rating: 7.3, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Kylian Mbappé", pos: "FW", rating: 8.1, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Vinícius Júnior", pos: "FW", rating: 8.3, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 }
      ],
      away: [
        { name: "Marc-André ter Stegen", pos: "GK", rating: 7.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Jules Koundé", pos: "DF", rating: 7.1, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Ronald Araújo", pos: "DF", rating: 7.2, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Íñigo Martínez", pos: "DF", rating: 6.9, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Alejandro Balde", pos: "DF", rating: 7.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Pedri González", pos: "MF", rating: 7.8, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Marc Casadó", pos: "MF", rating: 7.1, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Dani Olmo", pos: "MF", rating: 7.6, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Lamine Yamal", pos: "FW", rating: 8.4, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Robert Lewandowski", pos: "FW", rating: 8.2, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 },
        { name: "Raphinha Dias", pos: "FW", rating: 8.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0 }
      ]
    },
    form: { home: ["W", "W", "W", "L", "W"], away: ["W", "W", "W", "W", "W"] },
    h2h: { homeWins: 105, awayWins: 100, draws: 52 }
  },
  {
    id: "match-3",
    sport: "cricket",
    homeTeam: "India",
    awayTeam: "Pakistan",
    homeLogo: "🇮🇳",
    awayLogo: "🇵🇰",
    status: "LIVE",
    minute: 115,
    homeScore: 180,
    awayScore: 181,
    league: "ICC T20 World Cup • Super 8s",
    venue: "Narendra Modi Stadium, Ahmedabad, India",
    referee: "Richard Kettleborough (Umpire)",
    attendance: "132,000 (House Full)",
    possession: { home: 65, away: 35 },
    shots: { home: 18, away: 12 },
    shotsOnTarget: { home: 12, away: 8 },
    xg: { home: 1.95, away: 1.80 },
    passes: { home: 412, away: 295 },
    passAccuracy: { home: 90, away: 82 },
    fouls: { home: 0, away: 0 },
    yellowCards: { home: 0, away: 0 },
    redCards: { home: 0, away: 0 },
    corners: { home: 0, away: 0 },
    saves: { home: 0, away: 0 },
    timeline: [
      { id: "e10", minute: 1, type: "goal", team: "away", player: "Babar Azam", detail: "Wicket! Caught Pant b Bumrah for 4", isKey: true },
      { id: "e11", minute: 15, type: "goal", team: "away", player: "Mohammad Rizwan", detail: "Solid 49 (38) before clean bowled by Kuldeep", isKey: false },
      { id: "e12", minute: 45, type: "goal", team: "away", player: "Fakhar Zaman", detail: "Smashing 55 (32) helps Pakistan reach 181/7", isKey: true },
      { id: "e13", minute: 60, type: "goal", team: "home", player: "Rohit Sharma", detail: "Out! Caught Babar b Rauf for 12", isKey: false },
      { id: "e14", minute: 85, type: "goal", team: "home", player: "Hardik Pandya", detail: "Crucial cameos: 40 runs (24 balls) stabilizes flow", isKey: false },
      { id: "e15", minute: 110, type: "key", team: "home", player: "Virat Kohli", detail: "Kohli reaches 82* (53 balls)! Sensational run chase", isKey: true }
    ],
    players: {
      home: [
        { name: "Virat Kohli", pos: "BAT", rating: 9.8, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 82, ballsFaced: 53, foursCount: 6, sixesCount: 4 },
        { name: "Hardik Pandya", pos: "AR", rating: 8.6, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 40, ballsFaced: 24, foursCount: 3, sixesCount: 2, wicketsTaken: 1, oversBowled: 3, runsConceded: 28 },
        { name: "Rishabh Pant", pos: "WK", rating: 8.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 22, ballsFaced: 14, foursCount: 2, sixesCount: 1 },
        { name: "Rohit Sharma", pos: "BAT", rating: 7.2, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 12, ballsFaced: 8, foursCount: 1, sixesCount: 1 },
        { name: "Suryakumar Yadav", pos: "BAT", rating: 6.8, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 18, ballsFaced: 12, foursCount: 2, sixesCount: 0 },
        { name: "Jasprit Bumrah", pos: "BOWL", rating: 9.6, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 3, oversBowled: 4, runsConceded: 22, economyRate: 5.5 },
        { name: "Kuldeep Yadav", pos: "BOWL", rating: 8.4, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 2, oversBowled: 4, runsConceded: 30, economyRate: 7.5 },
        { name: "Arshdeep Singh", pos: "BOWL", rating: 7.8, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 1, oversBowled: 4, runsConceded: 35, economyRate: 8.75 }
      ],
      away: [
        { name: "Fakhar Zaman", pos: "BAT", rating: 8.8, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 55, ballsFaced: 32, foursCount: 5, sixesCount: 3 },
        { name: "Mohammad Rizwan", pos: "WK", rating: 8.2, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 49, ballsFaced: 38, foursCount: 4, sixesCount: 0 },
        { name: "Babar Azam", pos: "BAT", rating: 6.5, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 4, ballsFaced: 6, foursCount: 0, sixesCount: 0 },
        { name: "Shaheen Afridi", pos: "BOWL", rating: 8.5, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 2, oversBowled: 4, runsConceded: 38, economyRate: 9.5 },
        { name: "Haris Rauf", pos: "BOWL", rating: 7.4, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 1, oversBowled: 3.2, runsConceded: 42, economyRate: 12.6 },
        { name: "Naseem Shah", pos: "BOWL", rating: 8.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 1, oversBowled: 4, runsConceded: 29, economyRate: 7.25 }
      ]
    },
    form: { home: ["W", "W", "W", "W", "L"], away: ["W", "L", "W", "W", "L"] },
    h2h: { homeWins: 9, awayWins: 3, draws: 0 },
    cricketData: {
      currentInnings: "home",
      overs: 19,
      ballsInOver: 1,
      runs: 180,
      wickets: 4,
      target: 182,
      runsNeeded: 2,
      ballsRemaining: 5,
      currentPartnership: "54 runs (28 balls) - Kohli & Pant",
      lastFewBalls: ["4", "1", "6", "W", "1", "2"],
      batsmen: [
        { name: "Virat Kohli", runs: 82, balls: 53, fours: 6, sixes: 4, sr: 154.7, status: "not_out" },
        { name: "Rishabh Pant", runs: 22, balls: 14, fours: 2, sixes: 1, sr: 157.1, status: "not_out" },
        { name: "Hardik Pandya", runs: 40, balls: 24, fours: 3, sixes: 2, sr: 166.6, status: "out", howOut: "c Rizwan b Shaheen" },
        { name: "Rohit Sharma", runs: 12, balls: 8, fours: 1, sixes: 1, sr: 150.0, status: "out", howOut: "c Babar b Haris Rauf" }
      ],
      bowlers: [
        { name: "Shaheen Afridi", overs: "4.0", maidens: 0, runs: 38, wickets: 2, econ: 9.50 },
        { name: "Haris Rauf", overs: "3.1", maidens: 0, runs: 42, wickets: 1, econ: 13.26 },
        { name: "Naseem Shah", overs: "4.0", maidens: 0, runs: 29, wickets: 1, econ: 7.25 },
        { name: "Shadab Khan", overs: "4.0", maidens: 0, runs: 32, wickets: 0, econ: 8.00 }
      ],
      squadMembers: {
        home: ["Rohit Sharma (C)", "Yashasvi Jaiswal", "Virat Kohli", "Suryakumar Yadav", "Rishabh Pant (WK)", "Hardik Pandya (VC)", "Ravindra Jadeja", "Axar Patel", "Kuldeep Yadav", "Jasprit Bumrah", "Arshdeep Singh", "Mohammed Siraj", "Sanju Samson", "Shivam Dube", "Yuzvendra Chahal"],
        away: ["Babar Azam (C)", "Mohammad Rizwan (WK)", "Saim Ayub", "Fakhar Zaman", "Iftikhar Ahmed", "Shadab Khan", "Imad Wasim", "Shaheen Afridi", "Haris Rauf", "Naseem Shah", "Mohammad Amir", "Azam Khan", "Usman Khan", "Abbas Afridi", "Abrar Ahmed"]
      }
    }
  },
  {
    id: "match-4",
    sport: "cricket",
    homeTeam: "India",
    awayTeam: "Australia",
    homeLogo: "🇮🇳",
    awayLogo: "🇦🇺",
    status: "LIVE",
    minute: 450,
    homeScore: 385,
    awayScore: 312,
    league: "Border-Gavaskar Trophy • 2nd Test",
    venue: "Eden Gardens, Kolkata, India",
    referee: "Nitin Menon (Umpire)",
    attendance: "68,000 (Day 5)",
    possession: { home: 45, away: 55 },
    shots: { home: 10, away: 15 },
    shotsOnTarget: { home: 5, away: 8 },
    xg: { home: 1.20, away: 1.50 },
    passes: { home: 310, away: 380 },
    passAccuracy: { home: 85, away: 87 },
    fouls: { home: 0, away: 0 },
    yellowCards: { home: 0, away: 0 },
    redCards: { home: 0, away: 0 },
    corners: { home: 0, away: 0 },
    saves: { home: 0, away: 0 },
    timeline: [
      { id: "e20", minute: 100, type: "goal", team: "home", player: "Yashasvi Jaiswal", detail: "Hundreds! Brilliant 121 in 1st Innings", isKey: true },
      { id: "e21", minute: 220, type: "goal", team: "away", player: "Marnus Labuschagne", detail: "Resolute 82 in 1st innings leads Australia", isKey: false },
      { id: "e22", minute: 340, type: "goal", team: "home", player: "Ravichandran Ashwin", detail: "Fifer! Ashwin claims 5 wickets in first innings", isKey: true },
      { id: "e23", minute: 400, type: "goal", team: "away", player: "Steve Smith", detail: "Out! Caught behind b Ashwin for 94", isKey: true }
    ],
    players: {
      home: [
        { name: "Yashasvi Jaiswal", pos: "BAT", rating: 9.0, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 121, ballsFaced: 180 },
        { name: "Ravichandran Ashwin", pos: "AR", rating: 9.5, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 7, oversBowled: 44, runsConceded: 135 },
        { name: "Ravindra Jadeja", pos: "AR", rating: 9.1, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 5, oversBowled: 38, runsConceded: 110, runsScored: 68, ballsFaced: 112 },
        { name: "Rishabh Pant", pos: "WK", rating: 8.6, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 88, ballsFaced: 95 }
      ],
      away: [
        { name: "Steve Smith", pos: "BAT", rating: 8.9, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 94, ballsFaced: 182 },
        { name: "Marnus Labuschagne", pos: "BAT", rating: 8.2, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, runsScored: 58, ballsFaced: 110 },
        { name: "Pat Cummins", pos: "BOWL", rating: 8.5, goals: 0, assists: 0, passes: 0, passAccuracy: 0, tackles: 0, xg: 0, wicketsTaken: 4, oversBowled: 35, runsConceded: 98, runsScored: 18, ballsFaced: 35 }
      ]
    },
    form: { home: ["W", "L", "W", "W", "W"], away: ["L", "W", "L", "D", "W"] },
    h2h: { homeWins: 32, awayWins: 45, draws: 29 },
    cricketData: {
      currentInnings: "away",
      overs: 88,
      ballsInOver: 4,
      runs: 280,
      wickets: 7,
      target: 313,
      runsNeeded: 33,
      ballsRemaining: 74,
      currentPartnership: "14 runs (32 balls) - Cummins & Starc",
      lastFewBalls: ["0", "0", "0", "W", "1", "0"],
      batsmen: [
        { name: "Pat Cummins", runs: 18, balls: 35, fours: 1, sixes: 1, sr: 51.4, status: "not_out" },
        { name: "Mitchell Starc", runs: 4, balls: 12, fours: 0, sixes: 0, sr: 33.3, status: "not_out" },
        { name: "Steve Smith", runs: 94, balls: 182, fours: 8, sixes: 0, sr: 51.6, status: "out", howOut: "lbw b Ashwin" },
        { name: "Marnus Labuschagne", runs: 58, balls: 110, fours: 5, sixes: 0, sr: 52.7, status: "out", howOut: "c Rahul b Jadeja" }
      ],
      bowlers: [
        { name: "Ravichandran Ashwin", overs: "28.4", maidens: 6, runs: 85, wickets: 4, econ: 2.96 },
        { name: "Ravindra Jadeja", overs: "26.0", maidens: 5, runs: 72, wickets: 3, econ: 2.76 },
        { name: "Jasprit Bumrah", overs: "18.0", maidens: 4, runs: 54, wickets: 0, econ: 3.00 },
        { name: "Mohammed Siraj", overs: "15.0", maidens: 2, runs: 49, wickets: 0, econ: 3.26 }
      ],
      squadMembers: {
        home: ["Rohit Sharma (C)", "Yashasvi Jaiswal", "Shubman Gill", "Virat Kohli", "Rishabh Pant (WK)", "KL Rahul", "Ravindra Jadeja", "Ravichandran Ashwin", "Jasprit Bumrah", "Mohammed Siraj", "Akash Deep", "Kuldeep Yadav", "Dhruv Jurel", "Sarfaraz Khan", "Washington Sundar"],
        away: ["Pat Cummins (C)", "Steven Smith", "Marnus Labuschagne", "Travis Head", "Usman Khawaja", "Alex Carey (WK)", "Mitchell Starc", "Josh Hazlewood", "Nathan Lyon", "Cameron Green", "Mitchell Marsh", "Scott Boland", "Todd Murphy", "Matt Renshaw", "Marcus Harris"]
      }
    }
  }
];

// Mock database storage for admin users
let usersDb = [
  { id: "u-1", email: "tharunb8830@gmail.com", role: "Super Admin", joinDate: "2026-01-15", status: "Active" },
  { id: "u-2", email: "coach.alex@sportvision.ai", role: "Coach / Tactical Analyst", joinDate: "2026-03-22", status: "Active" },
  { id: "u-3", email: "scout.jones@unitedfc.com", role: "Professional Scout", joinDate: "2026-05-10", status: "Active" },
  { id: "u-4", email: "fantasy.guru@gmail.com", role: "Fantasy Pro Player", joinDate: "2026-05-28", status: "Suspended" }
];

// API Endpoints
app.get("/api/matches", (req, res) => {
  res.json(fixtures);
});

// AI Predictions & Insights Engine via Gemini API
app.post("/api/ai/analyse", async (req, res) => {
  const { homeTeam, awayTeam, homeScore, awayScore, stats, league, type } = req.body;

  const prompt = `Analyze this simulated professional football match for the Sports Analytics dashboard.
Match Details:
League: ${league || "Premier League"}
Fixture: ${homeTeam} vs ${awayTeam} ${homeScore !== undefined ? `(${homeScore} - ${awayScore})` : "(Upcoming Match)"}
Available Match Stats: ${JSON.stringify(stats || {})}
Analysis Task requested: ${type || "full"}

Generate a highly structured professional tactical analytics report. Respond in a strict JSON format with the following keys. Please ensure the response contains ONLY raw valid JSON and no markdown formatting wrappers (no \`\`\`json block, check spelling and commas perfectly).
JSON Structure:
{
  "winProbability": { "home": number, "away": number, "draw": number },
  "tacticalInsight": "detailed strategic overview of how both managers set up their teams",
  "keyBattle": "the critical player comparison or match mismatch detail matching the stats",
  "expectedGoals": { "home": number, "away": number },
  "teamStrengths": {
    "home": ["strength 1", "strength 2"],
    "away": ["strength 1", "strength 2"]
  },
  "fantasyRecommendation": {
    "captain": "Recommended player name and explanation",
    "differentialPick": "Under-the-radar player highlight and stats reason",
    "riskVerdict": "Fantasy risk assessment for managers"
  },
  "keyMomentChronicle": "Written breakdown of how this scoreline was forged or is likely to play out"
}`;

  const defaultAnalyses: Record<string, any> = {
    "match-1": {
      winProbability: { home: 65, away: 20, draw: 15 },
      tacticalInsight: "Arsenal controls the central half-spaces with Ødegaard dropping deep to form a line of 3. Chelsea is defending deep in a 4-4-2 block looking to play direct transition balls to Cole Palmer on the right flank.",
      keyBattle: "Declan Rice vs Moisés Caicedo in central midfield. Rice's counter-pressing (4 tackles) has neutralised Chelsea's ball progression.",
      expectedGoals: { home: 1.84, away: 1.15 },
      teamStrengths: {
        home: ["High intensive counter-press", "Right-wing triangles (Saka-White-Odegaard)"],
        away: ["Deadly transition speed through Palmer", "Wide full-back combinations"]
      },
      fantasyRecommendation: {
        captain: "Martin Ødegaard (8.5 Rating, Goal scorer, controls Arsenal's creative flow)",
        differentialPick: "Kai Havertz (Good structural runs, poaching inside the 6-yard box)",
        riskVerdict: "Arsenal defensive assets look slightly risky due to Palmer's counter-attacking threat."
      },
      keyMomentChronicle: "Arsenal opened the accounts early via Ødegaard, but Cole Palmer's precise penalty equalized. Havertz's towering header at the 57th minute restored the Gunners' narrow lead, forcing Chelsea to push higher and leave open room."
    },
    "match-2": {
      winProbability: { home: 45, away: 35, draw: 20 },
      tacticalInsight: "El Clásico setup promises high-intensity pressing. Hansi Flick's Barcelona operates a high defensive line with offside traps. Ancelotti's Madrid relies on rapid, lethal vertical counters through Vinícius Jr. and Mbappé.",
      keyBattle: "Vinícius Júnior vs Jules Koundé on Real Madrid's left-wing. Koundé's 1v1 defensive capability will decide Barcelona's safety.",
      expectedGoals: { home: 2.15, away: 1.95 },
      teamStrengths: {
        home: ["Fastest vertical counter-attacks in Europe", "Individual match-winning talent (Mbappé, Vini)"],
        away: ["Synchronized coordinate pressing high up", "Lamine Yamal's creative masterclass of space"]
      },
      fantasyRecommendation: {
        captain: "Jude Bellingham (High chance of box arrival and defensive tackles rewards)",
        differentialPick: "Raphinha Dias (Under-estimated winger who takes key direct free kicks)",
        riskVerdict: "Extremely high volatility match. Double defensive play from either team is highly discouraged."
      },
      keyMomentChronicle: "The legendary clash at the Bernabéu. Madrid will seek to exploit Barcelona's ultra-high backline using direct long passes behind the center-backs. Barcelona will respond with territorial dominance and fast flank ball switches."
    },
    "match-3": {
      winProbability: { home: 88, away: 11, draw: 1 },
      tacticalInsight: "India is chasing 182 in this epic T20 World Cup clash in India. King Virat Kohli is anchoring with absolute mastery, using calculations to guide the run rates. Pakistan's high pace Attack is bowling short of length to restrict India's boundaries.",
      keyBattle: "Virat Kohli vs Shaheen Afridi. Kohli's iconic wristwork and straight drives are completely neutralizing Shaheen's tailing swing.",
      expectedGoals: { home: 184, away: 181 },
      teamStrengths: {
        home: ["King Kohli's legendary run-chasing instinct", "Jasprit Bumrah's unmatched 5.5 econ death-over control"],
        away: ["Raw high-velocity pacers lineup", "Fakhar Zaman's aggressive middle overs spin attack sweepers"]
      },
      fantasyRecommendation: {
        captain: "Virat Kohli (Incredible 82* in tense chase, unmatched rating, safest pick!)",
        differentialPick: "Hardik Pandya (Crucial 40 off 24 plus a solid wicket contribution)",
        riskVerdict: "Extremely high pitch pressure can cause sudden batting collapse if pacers hit perfect yorker lines."
      },
      keyMomentChronicle: "Babar Azam fell early to Jasprit Bumrah's master lesson of bowling, but Fakhar Zaman's 55 set a solid 181 target. India's top order collapsed, but the Kohli-Pandya 54 runs master partnership has left India needing only 2 runs in the last 5 balls."
    },
    "match-4": {
      winProbability: { home: 75, away: 20, draw: 5 },
      tacticalInsight: "Eden Gardens Day 5 pitch is crumbling. R Ravichandran Ashwin and Ravindra Jadeja operate with double short leg and silly point fielders. Cummins & Starc seek to sweep and survive on a high-dust, turning surface.",
      keyBattle: "Ravichandran Ashwin vs Steve Smith. Smith patience vs Ashwin's deceptive carrom balls and side-spin changes.",
      expectedGoals: { home: 385, away: 288 },
      teamStrengths: {
        home: ["Ashwin-Jadeja spinning dual attack in sub-continent conditions", "Yashasvi Jaiswal's brilliant first innings century"],
        away: ["Pat Cummins' counter-fighting lower order runs", "Steve Smith's supreme technique in spinning tracks"]
      },
      fantasyRecommendation: {
        captain: "Ravichandran Ashwin (Already on 7 match wickets, Day 5 guarantees bowler bonus points)",
        differentialPick: "Yashasvi Jaiswal (His solid first innings score was the bedrock of India's stance)",
        riskVerdict: "Eden Gardens pitch is turning square. Playing specialist fast bowlers in fantasy is highly risky."
      },
      keyMomentChronicle: "India scored 385 led by Jaiswal's majestic 121, first bowling out Australia's lineup. In the final session of Day 5, Steve Smith led Australia's resilience with a hard-fought 94 runs, but Ashwin's triple strikes have left Australia looking at a crushing 33 runs deficit with only 3 wickets standing."
    }
  };

  let selectedMatchId = "match-1";
  if (homeTeam === "Real Madrid" || awayTeam === "Barcelona") {
    selectedMatchId = "match-2";
  } else if (homeTeam === "India" && awayTeam === "Pakistan") {
    selectedMatchId = "match-3";
  } else if (homeTeam === "India" && awayTeam === "Australia") {
    selectedMatchId = "match-4";
  } else {
    selectedMatchId = homeTeam === "Arsenal" ? "match-1" : "match-2";
  }

  const defaultAnalysis = defaultAnalyses[selectedMatchId] || defaultAnalyses["match-1"];

  const client = getGeminiClient();
  if (!client) {
    // Return mock prediction if no Gemini Key configured
    console.log("No GEMINI_API_KEY detected. Returning high-fidelity simulated sports wisdom.");
    return res.json({
      ...defaultAnalysis,
      isRealAi: false,
      notice: "Showing SportVision AI simulation engine predictions. Provide a valid Gemini API key to activate live real-time cognitive reasoning forecasts!"
    });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });

    if (response.text) {
      // Strip any accidental markdown wrap that LLMs sometimes do even with application/json requested
      let rawText = response.text.trim();
      if (rawText.startsWith("```json")) {
        rawText = rawText.replace(/^```json\s*/i, "").replace(/```$/, "");
      } else if (rawText.startsWith("```")) {
        rawText = rawText.replace(/^```\s*/i, "").replace(/```$/, "");
      }
      
      const parsed = JSON.parse(rawText.trim());
      return res.json({
        ...parsed,
        isRealAi: true
      });
    } else {
      throw new Error("Empty response from AI engine");
    }
  } catch (err: any) {
    console.error("Gemini AI API analysis failed, fallback deployed:", err.message);
    return res.json({
      ...defaultAnalysis,
      isRealAi: false,
      error: err.message
    });
  }
});

// Admin mock API list
app.get("/api/admin/users", (req, res) => {
  res.json(usersDb);
});

app.post("/api/admin/users", (req, res) => {
  const { email, role } = req.body;
  if (!email || !role) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const newUser = {
    id: `u-${Date.now()}`,
    email,
    role,
    joinDate: new Date().toISOString().split('T')[0],
    status: "Active"
  };
  usersDb.push(newUser);
  res.status(201).json(newUser);
});

app.patch("/api/admin/users/:id/toggle", (req, res) => {
  const { id } = req.params;
  const user = usersDb.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: "User not found" });
  user.status = user.status === "Active" ? "Suspended" : "Active";
  res.json(user);
});

app.delete("/api/admin/users/:id", (req, res) => {
  const { id } = req.params;
  usersDb = usersDb.filter(u => u.id !== id);
  res.json({ success: true });
});

// Active notifications template pool
const notificationPool = [
  { title: "GOAL! Arsenal 3-1 Chelsea", message: "Declan Rice scores a stunning 25-yard volley! Emirates Stadium is rocking.", category: "goal" },
  { title: "Lineup Announced", message: "Saka and Palmer both confirmed starters for London Derby. Havertz plays as No.9.", category: "lineup" },
  { title: "Injury Update", message: "Enzo Fernandez (Chelsea) subbed off holding hamstring. Caicedo takes captain armband.", category: "injury" },
  { title: "Match Kickoff imminent!", message: "Super Match Center link is active. Win probabilities updated live.", category: "start" }
];

app.get("/api/notifications/trigger", (req, res) => {
  const randomIndex = Math.floor(Math.random() * notificationPool.length);
  res.json(notificationPool[randomIndex]);
});

// Vite server setup for full-stack integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SportVision AI Platform listening on http://localhost:${PORT}`);
  });
}

startServer();
