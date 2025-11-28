# Telão Igreja - Church Presentation System

## Overview

Telão Igreja is a comprehensive church presentation control system designed for managing multimedia content on a secondary display (projector). The application enables church operators to control images, videos, audio, text slides, Bible verses, and hymns with real-time preview and keyboard shortcuts. Built as a single-page web application using React and TypeScript, it runs entirely in the browser with client-side storage via IndexedDB.

**Core Purpose**: Provide churches with a reliable, easy-to-use presentation system that can display media content on a projector while offering complete control from a primary screen.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing:
- `/` - Main control interface
- `/projector` - Full-screen projector view (opened in separate window)
- `/login` - User login page
- `/register` - New user registration
- `/forgot-password` - Password recovery
- `/admin/dashboard` - Admin panel with user management and logs
- `/user/home` - User dashboard
- `/access-denied` - Access denied page

**UI Component Library**: Radix UI primitives with shadcn/ui components for consistent, accessible interface elements. Material Design principles guide the overall design approach with focus on utility and clear visual feedback.

**State Management**: 
- Local component state using React hooks (useState, useEffect, useCallback, useRef)
- No global state management library - state is lifted when needed
- Inter-window communication via PostMessage API for synchronizing main control and projector windows

**Styling**: 
- TailwindCSS for utility-first styling
- Custom CSS variables for theming (light mode focused)
- Design system uses Inter font for UI, JetBrains Mono for technical displays

**Key Design Patterns**:
- Drag-and-drop for playlist reordering using @dnd-kit library
- File upload via react-dropzone with support for images, videos, and audio
- Compound component pattern for complex UI elements (Tabs, Dialogs, Cards)

### Data Storage

**Client-Side Storage**: IndexedDB via `idb` library wrapper

**Database Schema**:
- `mediaItems` - Individual media files (images, videos, audio, text slides)
- `mediaBlobs` - Binary file data stored separately from metadata
- `playlists` - Saved playlist configurations
- `themes` - Text styling themes for overlays
- `bibleVerses` - Imported Bible verse collections
- `hymns` - Imported hymn/song collections  
- `settings` - Application-wide settings

**Data Flow**:
- All file uploads are converted to Blobs and stored in IndexedDB
- Object URLs generated from Blobs for rendering media
- Export/import functionality uses JSON serialization for playlist sharing

**Rationale**: Client-side storage eliminates need for backend database and enables offline functionality. All data remains on user's machine for privacy and simplicity.

### Backend Architecture

**Server**: Express.js with authentication and user management

**Purpose**: 
- Serves static assets in production
- Vite development middleware in development mode
- Authentication API endpoints (login, register, logout, refresh)
- User management endpoints (admin only)
- Login attempt logging for security

**Authentication System**:
- JWT-based authentication with access and refresh tokens
- BCrypt password hashing
- Rate limiting and brute force protection
- Account blocking functionality
- Login by email OR username

**API Endpoints**:
- `POST /api/auth/login` - User login with rate limiting
- `POST /api/auth/register` - New user registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/admin/users` - List all users (admin only)
- `GET /api/admin/login-attempts` - View login logs (admin only)
- `POST /api/admin/users/:id/block` - Block user (admin only)
- `POST /api/admin/users/:id/unblock` - Unblock user (admin only)
- `GET /api/user/profile` - Get current user profile

**User Roles**:
- `admin` - Full access to all features and user management
- `user` - Standard access to presentation system

**Demo Accounts**:
- Admin: admin@demo.com / demo123456
- User: user@demo.com / demo123456

### Media Handling

**Supported Formats**:
- Images: JPG, PNG, GIF, WebP
- Videos: MP4, WebM, MOV  
- Audio: MP3, M4A, WAV, OGG

**Display Modes**:
- Contain: Fit entire media while maintaining aspect ratio
- Cover: Fill screen, crop edges if needed
- Stretch: Distort to fill screen
- Crop: Center and crop to fill

**Fine Controls**: Zoom level and X/Y panning for precise positioning

**Text Overlays**: Layered text with customizable themes (font, size, color, shadow, alignment)

### Control Mechanisms

**Keyboard Shortcuts**:
- `Ctrl+Shift+T`: Toggle projector visibility
- `F9`: Pause/resume playback
- `Arrow Left/Right`: Navigate between playlist items
- Shortcuts work in both main window and projector window

**Playback Features**:
- Manual navigation (previous/next buttons)
- Auto-advance with configurable interval
- Loop playlist option
- Pause at end option
- Respects video duration for auto-advance timing

**Live Broadcasting**: Toggle "Live" mode to broadcast current preview to projector in real-time

### Window Management

**Multi-Window Architecture**:
- Main control window: Operator interface with preview, controls, and playlist
- Projector window: Full-screen display opened via `window.open()`
- Communication via `window.postMessage()` for state synchronization

**Projector States**:
- Visible: Show current media
- Hidden: Black screen or "Telão oculto" message
- Dark Screen: Toggle to blank screen without hiding

**Rationale**: Separate windows allow projector display on secondary monitor while operator maintains control on primary screen. PostMessage provides secure cross-window communication.

## External Dependencies

### UI Component Libraries
- **@radix-ui/**: Headless UI primitives (dialogs, dropdowns, sliders, etc.) - chosen for accessibility and customization
- **lucide-react**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe component variant management
- **tailwind-merge**: Utility for merging Tailwind classes without conflicts

### Drag and Drop
- **@dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities**: Modern drag-and-drop toolkit for playlist reordering - chosen for touch support and accessibility

### File Handling
- **react-dropzone**: File upload with drag-and-drop interface

### Data Management
- **idb**: IndexedDB wrapper with Promise-based API for cleaner async code
- **nanoid**: Unique ID generation for media items and entities

### Form Handling
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Validation resolver integration
- **zod**: Schema validation for data integrity

### HTTP & State
- **@tanstack/react-query**: Server state management and caching (minimal usage, mostly for structure)

### Build & Development
- **vite**: Build tool and dev server - chosen for fast HMR and modern ESM support
- **@vitejs/plugin-react**: React support for Vite
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution for development server

### Styling
- **tailwindcss**: Utility-first CSS framework
- **autoprefixer**: CSS vendor prefix automation
- **postcss**: CSS transformation tool

### Fonts
- **Google Fonts CDN**: Inter, JetBrains Mono, Montserrat, Poppins (loaded via HTML link tags)

### Database (PostgreSQL)
- **@neondatabase/serverless**: Neon Postgres serverless driver
- **drizzle-orm**: TypeScript ORM
- **drizzle-kit**: Schema migration tool

**Database Tables**:
- `users` - User accounts with email, username, password hash, role, and blocking status
- `login_attempts` - Login attempt logs for security monitoring

**Note**: The media content (images, videos) is still stored in client-side IndexedDB. PostgreSQL is used for user authentication and management.