TRAFFIC//INTEL — FRONTEND DASHBOARD PROTOTYPE

PROJECT
AI-Driven Intelligent Traffic Management & Congestion Control System
Based on the project synopsis and presentation.

HOW TO RUN
1. Download and extract this ZIP.
2. Open the extracted folder.
3. Double-click index.html to open it in Chrome, Edge or Firefox.
4. Use the left navigation to explore dashboard sections.
5. Click the refresh icon to generate new illustrative demo metrics.

TECHNOLOGY
- HTML5
- CSS3 (responsive layout)
- Vanilla JavaScript
- SVG illustration for the road network
- Google Fonts (requires internet for font loading; system fonts are fallback)

SCREENS
- Overview / Command Centre
- Traffic Network
- Congestion Analytics
- Signal Advisory
- Vehicle Insights
- Surveillance (3 × 3 camera wall with nine illustrative camera views)
- Data Sources
- Alerts & Incidents
- Project Overview

PROJECT ALIGNMENT
- Multimodal inputs: CCTV/computer vision, IoT roadside sensors, GPS/mapping
- Vehicle classes: cars, two-wheelers, buses, trucks
- Metrics: vehicle count, density, mean speed, occupancy
- Composite Congestion Score: C = 0.45D + 0.35S + 0.20O
- Proposed bands: below 30 free flow; 30–84 moderate/heavy; 85+ severe gridlock
- Bounded green-time advisory: 15–60 seconds
- Human-in-the-loop review and fail-safe fallback

IMPORTANT LIMITATIONS
This is a FRONTEND-ONLY academic prototype. All traffic values, road segments, map pins, source-health states, vehicle counts, camera views and alerts are illustrative demo data. It does not connect to live CCTV, YOLOv8 inference, ESP32/Arduino sensors, GPS/mapping APIs, MySQL, a prediction model or physical traffic lights. The "Mark as reviewed" button only changes the local UI status; it does not operate a signal.
