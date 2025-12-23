# 🎵 DMPR Technical Assessment

> **Decent Music PR - Spotify Integration Challenge**

A Next.js application showcasing Spotify API integration with artist search, detailed artist pages, and music preview functionality. Built with modern React, TypeScript, and Tailwind CSS.

---

## ✨ Features

- 🔍 **Artist Search**: Search for artists using Spotify's Web API
- 👤 **Artist Profiles**: Detailed artist pages with top tracks
- 🎧 **Music Preview**: Audio preview of tracks (bonus feature)
- 🎨 **Modern UI**: Styled with Tailwind CSS
- ⚡ **Fast Performance**: Built on Next.js 16 with React 19

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Spotify Developer Account (for API access)
- npm or yarn package manager

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up Spotify API credentials**

   - Visit [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app and get your Client ID & Client Secret
   - Configure environment variables (see Environment Setup below)

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

---

## 🔧 Environment Setup

Create a `.env.local` file in the root directory:

```env
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
```

---

## 📋 Technical Requirements

### Core Features ✅

- [x] **Search Implementation**: Modify search page to return Spotify artist results
- [x] **Dynamic Routing**: Artist detail pages at `/artists/[id]` route
- [x] **Artist Details**: Display artist name, Spotify link, and top 5 tracks
- [x] **Styling**: Professional UI design with Tailwind CSS

### Bonus Features 🎯

- [x] **Music Player**: Preview/play artist's top track
- [x] **Loading States**: Enhanced UX with loading indicators

---

## 🛠 Tech Stack

| Technology          | Purpose         | Version |
| ------------------- | --------------- | ------- |
| **Next.js**         | React Framework | 16.1.1  |
| **React**           | UI Library      | 19.2.3  |
| **TypeScript**      | Type Safety     | ^5      |
| **Tailwind CSS**    | Styling         | ^4      |
| **Spotify Web API** | Music Data      | v1      |

---

## 📱 API Integration

### Spotify Web API Endpoints Used

- **Search Artists**: `GET /search?type=artist`
- **Get Artist**: `GET /artists/{id}`
- **Get Artist's Top Tracks**: `GET /artists/{id}/top-tracks`

### Authentication Flow

This application uses the **Client Credentials** flow for server-side API requests.

---

## 🎨 Design Philosophy

Inspired by **decentmusicpr.com** aesthetic:

- **Bold Typography**: Large, impactful text hierarchy
- **Dark Theme**: Professional black background with white text
- **Minimal Interface**: Clean, distraction-free design
- **Focus on Content**: Music and artists take center stage

---

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 📁 Project Structure

```
dmpr-technical/
├── app/
│   ├── artists/
│   │   └── [id]/
│   │       └── page.tsx     # Artist detail page
│   ├── search/
│   │   └── page.tsx         # Search results page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── public/                  # Static assets
├── components/             # Reusable components
└── lib/                   # Utilities and API helpers
```

---

## 📄 License

This project is part of a technical assessment for **Decent Music PR**.

---

<div align="center">

**Built with ❤️ for DMPR Technical Assessment**

[🔗 Spotify Developer Documentation](https://developer.spotify.com/documentation/web-api) | [🎵 Decent Music PR](https://decentmusicpr.com)

</div>
