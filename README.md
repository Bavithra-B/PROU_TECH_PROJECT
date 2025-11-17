# 🚆 Railway Track Monitoring System

A modern, responsive web application for real-time railway track condition monitoring and IoT device management. Built with React, TypeScript, and Tailwind CSS as part of the Prou Technology Frontend Development Assessment.

Railway Monitor Dashboard

## 📋 Table of Contents

- Features
- Tech Stack
- Setup Instructions
- Project Structure
- Screenshot
- Assumptions & Design Decisions
- Bonus Features
- Future Enhancements

 Features

 Core Functionality
Real-time Dashboard: Overview of track health status, active devices, and critical alerts
Interactive Live Map: Visual representation of railway tracks with color-coded health indicators
Green: Good condition
Yellow: Warning - requires attention
Red: Critical - immediate action needed
Track Details: Comprehensive view of individual track segments with vibration analysis
Alert Management: Filterable list of all system alerts with severity levels
Device Monitoring: IoT device status including battery levels, GPS, and sensor health
Settings Panel: System configuration and user information

 Technical Features
- Fully responsive design (mobile, tablet, desktop)
- Mock JSON data simulation for realistic demo
- Interactive charts using Recharts library
- Dynamic routing with React Router
- Type-safe development with TypeScript
- Modern UI components using shadcn/ui
- Semantic color system with light/dark mode support

 Tech Stack

 Frontend Framework
React 18.3.1 - Modern UI library with hooks
TypeScript - Type-safe development
Vite - Fast build tool and dev server

Styling 
Tailwind CSS - Utility-first CSS framework


Data Visualization
Recharts 3.4.1 - Composable charting library for vibration data analysis

Routing & State
React Router DOM 6.30.1 - Client-side routing
TanStack Query 5.83.0 - Data fetching and caching



Setup Instructions

Prerequisites
- Node.js (v18 or higher)
- npm or bun package manager

Installation

1. Clone the repository
   git clone <repository-url>
   cd <folder_name>
   

2. Install dependencies 
   npm install
  

3. Start development server
   npm run dev
   
   The application will be available at `http://localhost:8080`

4. Build for production
   npm run build
   

5. Preview production build
   npm run preview


 Project Structure


src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── StatCard.tsx     # Dashboard statistics cards
│   ├── StatusBadge.tsx  # Status indicator component
│   ├── VibrationChart.tsx # Recharts line chart
│   └── NavLink.tsx      # Custom navigation link
├── pages/               # Route pages
│   ├── Dashboard.tsx    # Main dashboard view
│   ├── LiveMap.tsx      # Interactive track map
│   ├── Alerts.tsx       # Alert management
│   ├── Devices.tsx      # Device status monitoring
│   ├── TrackDetails.tsx # Individual track analysis
│   ├── Settings.tsx     # System settings
│   └── NotFound.tsx     # 404 page
├── data/                # Mock JSON data
│   ├── tracks.json      # Track information
│   ├── alerts.json      # Alert records
│   └── devices.json     # IoT device data
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles & design tokens


## 📸 Screenshots

### Dashboard
![Dashboard Overview](https://via.placeholder.com/1200x700/1e40af/ffffff?text=Dashboard+Overview)
*Real-time statistics and track health monitoring*

### Live Map
![Interactive Track Map](https://via.placeholder.com/1200x700/1e40af/ffffff?text=Live+Track+Map)
*Color-coded railway track visualization*

### Track Details
![Track Analysis](https://via.placeholder.com/1200x700/1e40af/ffffff?text=Track+Details+%26+Vibration+Analysis)
*Detailed vibration analysis and sensor readings*

### Alerts Management
![Alerts Dashboard](https://via.placeholder.com/1200x700/1e40af/ffffff?text=Alerts+Management)
*Comprehensive alert tracking and filtering*

### Device Monitoring
![Device Status](https://via.placeholder.com/1200x700/1e40af/ffffff?text=Device+Status+Monitoring)
*IoT device health and connectivity status*

Assumptions & Design Decisions

 Data Simulation
- Used mock JSON files to simulate real-time IoT sensor data
- Vibration data represented as array of measurements over time
- GPS coordinates use Chennai, India region as reference

UI/UX Choices
- Implemented semantic color system for consistent theming
- Status indicators (green/yellow/red) follow railway industry standards
- Sidebar navigation for easy access to all features
- Card-based layout for better information hierarchy

 Technical Decisions
- TypeScript for type safety and better developer experience
- Component-based architecture for reusability
- Responsive design mobile-first approach
- SVG-based map for lightweight, scalable visualization

Bonus Features Implemented

1. Comprehensive Design System
   - Custom color palette with semantic tokens
   - Consistent spacing and typography
   - Dark mode ready (tokens defined)

2. Interactive Visualizations
   - Dynamic vibration charts
   - Hover tooltips for detailed information
   - Clickable track segments on map

3. Advanced Filtering
   - Alert filtering by severity and status
   - Search functionality (UI ready)
   - Date range selection (UI ready)

4. Professional Documentation
   - Well-commented code
   - Type definitions for all data structures
   - Comprehensive README

 Future Enhancements

Real-time Data Integration: Connect to actual IoT devices via WebSocket
Authentication: User login and role-based access control
Export Reports: Generate PDF reports of track conditions
Notifications: Push notifications for critical alerts
Analytics Dashboard: Historical data trends and predictive maintenance
Map Integration: Google Maps or Mapbox for real geographic visualization
Mobile App: React Native version for field technicians



