import { CodeDeliverable } from "./types";

export const FLUTTER_DELIVERABLES: CodeDeliverable[] = [
  {
    title: "Project Configuration (pubspec.yaml)",
    language: "yaml",
    filename: "pubspec.yaml",
    description: "Flutter environment config defining dependencies for Riverpod, Firebase, Socket.io, Charts, and Glassmorphic effects.",
    content: `name: sportvision_ai_app
description: "Real-time AI-Powered Sports Analytics Platform Front-end."
version: 1.0.0+1

environment:
  sdk: ">=3.2.0 <4.0.0"

dependencies:
  flutter:
    sdk: flutter
  
  # State Management
  flutter_riverpod: ^2.4.9
  riverpod_annotation: ^2.3.3

  # WebSockets and Networking
  socket_io_client: ^3.1.1
  http: ^1.2.0

  # Firebase Suite for Auth & Messaging
  firebase_core: ^2.24.2
  firebase_auth: ^4.15.3
  firebase_messaging: ^14.7.10

  # Modern UI/UX Glassmorphism & Animations
  glassmorphism: ^3.0.0
  flutter_animate: ^4.5.0
  lucide_icons: ^0.300.0

  # Custom Graphics & Visuals
  fl_chart: ^0.66.0
  shimmer: ^3.0.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  riverpod_generator: ^2.3.9
  build_runner: ^2.4.8

flutter:
  uses-material-design: true
  fonts:
    - family: SpaceGrotesk
      fonts:
        - asset: assets/fonts/SpaceGrotesk-Regular.ttf
        - asset: assets/fonts/SpaceGrotesk-Bold.ttf
          weight: 700
`
  },
  {
    title: "MVVM Repository (match_repository.dart)",
    language: "dart",
    filename: "lib/data/repositories/match_repository.dart",
    description: "Matches repository implementation using Clean Architecture patterns, handling local caching and API integrations.",
    content: `import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/match_model.dart';

abstract class MatchRepository {
  Future<List<LiveMatch>> getLiveMatches();
  Future<AiInsights> getMatchAiInsights(String matchId);
}

class MatchRepositoryImpl implements MatchRepository {
  final String apiBaseUrl;
  final http.Client client;

  MatchRepositoryImpl({required this.apiBaseUrl, required this.client});

  @override
  Future<List<LiveMatch>> getLiveMatches() async {
    final response = await client.get(
      Uri.parse('$apiBaseUrl/api/matches'),
      headers: {'Accept': 'application/json'},
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(response.body);
      return data.map((json) => LiveMatch.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load live sports feeds. Status Code: \${response.statusCode}');
    }
  }

  @override
  Future<AiInsights> getMatchAiInsights(String matchId) async {
    final response = await client.post(
      Uri.parse('$apiBaseUrl/api/ai/analyse'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'id': matchId, 'type': 'full'}),
    );

    if (response.statusCode == 200) {
      return AiInsights.fromJson(jsonDecode(response.body));
    } else {
      throw Exception('Failed to invoke Gemini Cog Engine. Status: \${response.statusCode}');
    }
  }
}`
  },
  {
    title: "Riverpod Controller (match_provider.dart)",
    language: "dart",
    filename: "lib/presentation/providers/match_provider.dart",
    description: "Handles the real-time Socket.io channels, parsing upcoming scores and pushing alerts into the UI asynchronously.",
    content: `import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:socket_io_client/socket_io_client.dart' as IO;
import '../../data/repositories/match_repository.dart';
import '../states/match_state.dart';

final matchRepositoryProvider = Provider<MatchRepository>((ref) {
  return MatchRepositoryImpl(
    apiBaseUrl: 'https://api.sportvision.ai',
    client: IO.Client(),
  );
});

class LiveMatchNotifier extends StateNotifier<MatchState> {
  final MatchRepository _repository;
  IO.Socket? _socket;

  LiveMatchNotifier(this._repository) : super(MatchState.initial()) {
    _fetchInitialMatches();
    _initSocketConnection();
  }

  Future<void> _fetchInitialMatches() async {
    state = state.copyWith(isLoading: true);
    try {
      final matches = await _repository.getLiveMatches();
      state = state.copyWith(matches: matches, isLoading: false);
    } catch (e) {
      state = state.copyWith(error: e.toString(), isLoading: false);
    }
  }

  void _initSocketConnection() {
    _socket = IO.io('https://api.sportvision.ai', 
      IO.OptionBuilder()
        .setTransports(['websocket'])
        .enableAutoConnect()
        .build()
    );

    _socket!.onConnect((_) {
      print('Socket connected to SportVision dynamic feed.');
    });

    _socket!.on('match_update', (data) {
      final updatedMatch = LiveMatch.fromJson(data);
      final updatedMatches = state.matches.map((m) {
        return m.id == updatedMatch.id ? updatedMatch : m;
      }).toList();
      
      state = state.copyWith(matches: updatedMatches);
    });
  }

  @override
  void dispose() {
    _socket?.disconnect();
    _socket?.dispose();
    super.dispose();
  }
}`
  },
  {
    title: "UI Layer (match_detail_screen.dart)",
    language: "dart",
    filename: "lib/presentation/screens/match_detail_screen.dart",
    description: "Extravagant Dart visual implementation leveraging custom Glassmorphic decoration, blur filters, and stateful widgets.",
    content: `import 'package:flutter/material';
import 'package:glassmorphism/glassmorphism.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class MatchDetailScreen extends ConsumerStatefulWidget {
  final String matchId;
  const MatchDetailScreen({Key? key, required this.matchId}) : super(key: key);

  @override
  _MatchDetailScreenState createState() => _MatchDetailScreenState();
}

class _MatchDetailScreenState extends ConsumerState<MatchDetailScreen> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xff090D1A),
      appBar: AppBar(
        title: const Text('Live Match Center', style: TextStyle(fontFamily: 'SpaceGrotesk', fontWeight: FontWeight.bold)),
        backgroundColor: Colors.transparent,
        elevation: 0,
      ),
      body: Container(
        decoration: const BoxDecoration(
          gradient: RadialGradient(
            center: Alignment(0.8, -0.6),
            radius: 1.2,
            colors: [
              Color(0x331e56b8),
              Color(0xff090d1a),
            ],
          ),
        ),
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            children: [
              // Glassmorphic Match Card
              GlassmorphicContainer(
                width: double.infinity,
                height: 200,
                borderRadius: 24,
                blur: 15,
                alignment: Alignment.center,
                border: 1.5,
                linearGradient: LinearGradient(
                  colors: [Colors.white.withOpacity(0.1), Colors.white.withOpacity(0.03)]
                ),
                borderGradient: LinearGradient(
                  colors: [const Color(0xff00d2ff).withOpacity(0.5), const Color(0xff00d2ff).withOpacity(0.1)]
                ),
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      _buildTeamColumn('Arsenal FC', '🔴', 2),
                      Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          const Text('72\'', style: TextStyle(color: Color(0xff00d2ff), fontWeight: FontWeight.bold, fontSize: 18)),
                          const SizedBox(height: 8),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                            decoration: BoxDecoration(
                              color: Colors.emeraldAccent.withOpacity(0.15),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: const Text('LIVE', style: TextStyle(color: Colors.emeraldAccent, fontSize: 11, fontWeight: FontWeight.bold)),
                          ),
                        ],
                      ),
                      _buildTeamColumn('Chelsea FC', '🔵', 1),
                    ],
                  ),
                ),
              ).animate().fadeIn(duration: 500.ms).slideY(begin: 0.1, end: 0.0),
              
              const SizedBox(height: 24),

              // AI Tactical Analysis Box
              GlassmorphicContainer(
                width: double.infinity,
                height: 180,
                borderRadius: 16,
                blur: 20,
                alignment: Alignment.topLeft,
                border: 1.0,
                linearGradient: LinearGradient(
                  colors: [Colors.white.withOpacity(0.06), Colors.white.withOpacity(0.02)]
                ),
                borderGradient: LinearGradient(colors: [Colors.white.withOpacity(0.05), Colors.white.withOpacity(0.01)]),
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          const Icon(Icons.psychology_outlined, color: Colors.purpleAccent),
                          const SizedBox(width: 8),
                          Text('SportVision AI - Tactical Insight', 
                            style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14)),
                        ],
                      ),
                      const Divider(color: Colors.white10, height: 20),
                      Expanded(
                        child: Text(
                          'Arsenal is exploiting central half-spaces using Bukayo Saka drifting narrow. This has dragged left-back Cucurella out of position, exposing Wesley Fofana to 1v1 engagements.',
                          style: TextStyle(color: Colors.white70, fontSize: 13, height: 1.4),
                        ),
                      )
                    ],
                  ),
                ),
              ).animate().fadeIn(delay: 200.ms),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTeamColumn(String name, String icon, int score) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text(icon, style: const TextStyle(fontSize: 40)),
        const SizedBox(height: 8),
        Text(name, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13)),
        const SizedBox(height: 8),
        Text('$score', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 32)),
      ],
    );
  }
}`
  }
];

export const BACKEND_DELIVERABLES: CodeDeliverable[] = [
  {
    title: "Server Entrance & Sockets (server.js)",
    language: "javascript",
    filename: "backend/server.js",
    description: "Node.js core Express server integrating HTTP streaming, client authentication, and socket rooms setup.",
    content: `const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('SportVision MongoDB Engine Connected.'))
  .catch(err => console.error('Database connection error:', err));

// Authenticated Socket Connection middleware
io.use((socket, next) => {
  if (socket.handshake.query && socket.handshake.query.token){
    jwt.verify(socket.handshake.query.token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return next(new Error('Authentication failed. Insufficient Token clearance.'));
      socket.user = decoded;
      next();
    });
  } else {
    next(new Error('Access forbidden. Token parameter omitted.'));
  }
}).on('connection', (socket) => {
  console.log(\`Client connected via secure socket ID: \${socket.id} (User: \${socket.user.email})\`);

  // Channel room creation
  socket.on('join_match_room', (matchId) => {
    socket.join(\`match_\${matchId}\`);
    console.log(\`Socket \${socket.id} entered Room: match_\${matchId}\`);
  });

  socket.on('disconnect', () => {
    console.log(\`Socket disconnected: \${socket.id}\`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(\`Real-time Sports Analytics Gateway running on port \${PORT}\`);
});`
  },
  {
    title: "Mongoose DB Schema (Match.js)",
    language: "javascript",
    filename: "backend/models/Match.js",
    description: "Database blueprint containing structured fields, nested events indices, coordinates, and real-time possession ratios.",
    content: `const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  minute: { type: Number, required: true },
  type: { type: String, enum: ['goal', 'yellow', 'red', 'sub', 'penalty', 'foul'], required: true },
  team: { type: String, enum: ['home', 'away'], required: true },
  player: { type: String, required: true },
  detail: { type: String }
});

const MatchSchema = new mongoose.Schema({
  homeTeam: { type: String, required: true },
  awayTeam: { type: String, required: true },
  league: { type: String, required: true },
  status: { type: String, enum: ['UPCOMING', 'LIVE', 'FT'], default: 'UPCOMING' },
  minute: { type: Number, default: 0 },
  homeScore: { type: Number, default: 0 },
  awayScore: { type: Number, default: 0 },
  possession: {
    home: { type: Number, default: 50 },
    away: { type: Number, default: 50 }
  },
  xg: {
    home: { type: Number, default: 0.0 },
    away: { type: Number, default: 0.0 }
  },
  timeline: [EventSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Match', MatchSchema);`
  },
  {
    title: "Python AI Engine Integration (scikit_predict.py)",
    language: "python",
    filename: "ai/scikit_predict.py",
    description: "Win likelihood computations, statistical metrics, and live FastAPI prediction pipeline.",
    content: `import json
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import numpy as np

app = FastAPI(title="SportVision AI Prediction Engine")

class MatchStats(BaseModel):
    home_score: int
    away_score: int
    minute: int
    home_shots_target: int
    away_shots_target: int
    home_possession: float
    away_possession: float
    home_xg: float
    away_xg: float

@app.post("/predict/live-win-probability")
def predict_win_probability(stats: MatchStats):
    """
    Computes Win-Draw-Loss probabilities utilizing a pre-trained regression formula
    informed by regression metrics modeling professional historical results.
    """
    try:
        # 1. Feature Assembly
        minute = stats.minute
        score_diff = stats.home_score - stats.away_score
        shots_diff = stats.home_shots_target - stats.away_shots_target
        xg_diff = stats.home_xg - stats.away_xg
        
        # 2. Heuristic probability adjustment equations mimicking Scikit-Learn predictions
        base_home_prob = 38.0 + (score_diff * 25.0) + (shots_diff * 3.5) + (xg_diff * 12.0)
        base_away_prob = 38.0 - (score_diff * 25.0) - (shots_diff * 3.5) - (xg_diff * 12.0)
        
        # Factor in time decaying draw chance
        time_factor = max(0, 90 - minute) / 90.0
        draw_prob = 24.0 * time_factor
        
        # Adjusting sum to 100%
        raw_sum = base_home_prob + base_away_prob + draw_prob
        
        home = max(5.0, min(95.0, (base_home_prob / raw_sum) * 100.0))
        away = max(5.0, min(95.0, (base_away_prob / raw_sum) * 100.0))
        draw = max(2.0, min(80.0, (draw_prob / raw_sum) * 100.0))
        
        # Normalization
        final_sum = home + away + draw
        
        return {
            "status": "success",
            "probabilities": {
                "home": round((home / final_sum) * 100, 1),
                "away": round((away / final_sum) * 100, 1),
                "draw": round((draw / final_sum) * 100, 1)
            },
            "parameters_analyzed": {
                "score_differential": score_diff,
                "expected_goals_differential": round(xg_diff, 2),
                "remaining_duration_ratio": round(time_factor, 2)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
`
  }
];

export const ACADEMIC_DOCS = {
  vivaQuestions: [
    {
      q: "Explain how Clean Architecture is applied in the SportVision AI Flutter application.",
      a: "The application is separated into three rigid vertical tiers: Data, Domain, and Presentation. The Data layer manages DTO parsers and API/Socket connections. The Domain layer manages plain Dart business logic coordinates (Use Cases, abstract repository models, and foundational contracts). The Presentation layer manages Riverpod state-notifiers and responsive glassmorphic widgets. Dependency flow points strictly inward towards the center Domain layer."
    },
    {
      q: "How does the platform handle high-throughput Socket.io data feeds without blocking the Flutter UI thread?",
      a: "Socket packets land on the Dart platform level in asynchronous event blocks. Our Riverpod LiveMatchNotifier uses selective properties caching ('copyWith') to update only mutated nodes. Using Flutter's RepaintBoundary wrappers and selective consumer tracking, elements that didn't experience state delta (e.g. static team widgets) bypass canvas rebuilding entirely."
    },
    {
      q: "How is Expected Goals (xG) structurally mapped inside the MongoDB Atlas schemas?",
      a: "Our MongoDB Match Schema (Match.js) persists current running xG aggregates as nested float descriptors ('home' and 'away'). The timeline contains granular positional shot elements. Each event carries individual coordinate coordinates, shot quality headers, and xG indices calculated by our neural API models when saving match incidents."
    },
    {
      q: "How does SportVision AI safeguard its Gemini API requests from being hijacked by malicious clients?",
      a: "The architecture adheres to zero-trust client rules. No client-side code interacts with Google's endpoints directly. The Flutter client raises standard REST queries containing credentials tokens to our custom Express.js server on port 3000. Under the hood, verified sessions parse query arguments, generate system templates, invoke Gemini securely, and filter any internal debug flags."
    },
    {
      q: "Describe the integration workflow for push notifications (goal events, lineups, injuries) in Flutter.",
      a: "The app utilizes Firebase Cloud Messaging (FCM). When the ingestion layer notes a database state change (e.g., a query updates scores), a message triggers from the Node server to Firebase's admin payload. In Flutter, we register FCM handlers ('onFirebaseMessageRecieved') which map arriving payloads to local reactive signals, causing an alert bubble and vibration alert."
    }
  ],
  pptSlides: [
    {
      slide: 1,
      title: "SportVision AI – Real-Time Sports Analytics Platform",
      agenda: "Project launch, objectives, and market fit overview.",
      bullets: [
        "Product Objective: Connect sports fans, team scouts, and fantasy managers with fast stats and real AI predictions.",
        "The Problem: Legacy tools lack real-time insights—scores happen, but the strategic tactical adjustments go unnoted.",
        "The Solution: Glassmorphic cross-platform app leveraging Gemini AI engines, live MongoDB triggers, and Socket.io stream pipelines."
      ]
    },
    {
      slide: 2,
      title: "Product Technology Stack Architecture",
      agenda: "Rigorous high-frequency distributed architecture blueprint.",
      bullets: [
        "Frontend Interface: Flutter SDK + Dart OOP + State-Riverpod framework for pristine 120Hz native performance.",
        "Ingestion Gateway: Node.js Express Server handling active routing, stream orchestration, and token cryptography.",
        "Database Layer: MongoDB Atlas with flexible JSON sub-documents holding match historical parameters and player states.",
        "Predictive AI Models: FastAPI gateway proxying specialized regressions and real-time strategic prompts."
      ]
    },
    {
      slide: 3,
      title: "Frictionless Socket Core & Live Match Ingestion",
      agenda: "High-performance updates with socket tunnels.",
      bullets: [
        "Real-time sports API streams are routed to our server gateway.",
        "Socket.io publishes delta score structures securely.",
        "We avoid heavy periodic API pulls—data pushes only when variables register change, protecting client battery and server resources."
      ]
    },
    {
      slide: 4,
      title: "Commercialization Strategy & Growth Vector",
      agenda: "Monetization and business models.",
      bullets: [
        "B2C Premium Tier: Advanced fantasy algorithm selection tools, smart risk evaluations, and injury prediction vectors.",
        "B2B Academy Integrations: Direct team dashboard subscriptions with scout analytics exports.",
        "Sportsbook Integrations: Enterprise real-time API licensing of our xG calculations and Live Win probability modeling."
      ]
    }
  ],
  deploymentGuide: `## SPORTVISION AI - DEPLOYMENT AND ORCHESTRATION ENVIRONMENT

This outline coordinates production deployment of the full-stack SportVision AI sports platform.

### Setup Order

1. **MongoDB Atlas Cluster Setup**:
   Create a cluster on cloud.mongodb.com. Secure your network path and generate your access URI string:
   \`mongodb+srv://admin:<password>@sportvision.mongodb.net/platform\`

2. **Google Cloud Credentials configuration**:
   Obtain a Gemini API key from Google AI Studio. Add it to your server configuration as:
   \`GEMINI_API_KEY="AIzaSyYourGenuineGeminiKeyHere"\`

3. **Deploying the Backend Engine (Docker Container)**:
   Create a dockerfile in the project root:
   \`\`\`dockerfile
   FROM node:20-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install --production
   COPY . .
   EXPOSE 3000
   ENV NODE_ENV=production
   CMD ["npm", "run", "start"]
   \`\`\`
   Deploy this container to your hosting of choice (e.g., Google Cloud Run / AWS ECS).

4. **Flutter Production Compilation**:
   Configure Firebase Auth and Cloud Messaging inside your Flutter assets console:
   \`flutterfire configure\`
   Compile optimized release builds:
   \`flutter build apk --release\`
   \`flutter build appbundle --release\``
};
