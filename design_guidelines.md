# Design Guidelines: Church Presentation Control App

## Design Approach

**Selected Approach**: Design System - Material Design Principles
**Justification**: This is a utility-focused productivity application requiring clear visual feedback, consistent interaction patterns, and efficient workflow for church presentation operators. Material Design provides excellent component structure for complex control interfaces while maintaining clarity.

## Core Design Elements

### A. Typography

**Font Stack**: 
- Primary: Inter (via Google Fonts CDN) - excellent for UI controls and readability
- Monospace: JetBrains Mono - for technical displays (timers, timestamps)

**Scale**:
- Headings: text-2xl (24px) semi-bold for panel titles
- Subheadings: text-lg (18px) medium for section headers  
- Body: text-base (16px) regular for controls and labels
- Small: text-sm (14px) for metadata, timestamps
- Captions: text-xs (12px) for tooltips, keyboard shortcuts

### B. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 for compact controls
- Standard spacing: p-4, gap-4 for general UI
- Generous spacing: p-8, gap-8 for major sections
- Component separation: mb-6, mt-12 for visual grouping

**Grid Structure**:
- Main interface: 3-column layout (sidebar-left | preview-center | playlist-right)
- Sidebar: w-64 (256px) fixed width for consistent controls
- Preview area: flex-1 with aspect-ratio-video container
- Playlist panel: w-80 (320px) scrollable with thumbnails

### C. Component Library

**Navigation & Controls**:
- Top toolbar: Fixed header with primary actions (h-14, px-4)
- Keyboard shortcut badges: Inline kbd elements with rounded corners, monospace text
- Icon buttons: 40x40px touch targets, clear hover states
- Icons: Heroicons (via CDN) for consistent iconography

**Playlist Components**:
- Thumbnail cards: 120x90px with 4:3 aspect ratio
- Drag handles: Visible grip-vertical icons
- Active item: Border highlight with subtle elevation
- Card spacing: gap-2 in grid layout

**Control Panels**:
- Grouped controls: Border-grouped sections with p-4 padding
- Slider controls: Full-width with visible track and thumb
- Toggle switches: Clear on/off states with labels
- Buttons: Primary (solid), Secondary (outline), Danger (red accent)

**Media Preview**:
- Preview window: Contained aspect-ratio box with max dimensions
- Fullscreen toggle: Floating button in top-right corner
- Overlay editor: Transparent overlay with editable text regions
- Status indicators: Small badges for playing/paused/muted states

**Forms & Inputs**:
- Text inputs: h-10 with clear borders, rounded corners
- Dropdowns: Consistent height (h-10) with chevron indicators
- File upload zone: Dashed border, min-h-32, centered prompt
- Color pickers: Inline swatches with popovers

**Modal & Overlays**:
- Settings modal: max-w-2xl centered with backdrop
- Text editor: Side panel (w-96) sliding from right
- Confirmation dialogs: Compact (max-w-md) with clear actions
- Tooltips: Dark background, white text, arrow pointers

**Data Display**:
- Theme templates: Card grid with preview thumbnails
- Bible/Hymn selector: Searchable list with verse numbers
- Audio tracks: Compact rows with waveform visualizations
- Timeline scrubber: Progress bar with time markers

**Feedback Elements**:
- Loading states: Subtle spinner animations
- Error messages: Inline alerts with icons
- Success confirmations: Toast notifications (top-right)
- Empty states: Centered illustrations with helpful text

**Projector View (Fullscreen Window)**:
- Clean canvas: No UI chrome, pure content display
- Status overlay: Minimally invasive corner indicators
- Keyboard hint: Semi-transparent overlay showing active shortcuts
- Black screen mode: Solid black with no elements

### D. Animations

**Use sparingly**:
- Transition duration: 200ms for most interactions
- Playlist reorder: Smooth drag animation (300ms)
- Modal enter/exit: Fade + scale (250ms)
- NO slide transitions in main UI - save for projector view only

## Layout Specifications

**Main Control Interface**:
- Container: max-w-full with h-screen
- Header: Fixed top, flex justify-between items-center
- Body: Grid layout with defined columns
- Footer: Status bar with connection/save indicators

**Responsive Breakpoints**:
- Desktop only: min-w-1280px (app not designed for mobile operation)
- Compact mode: 1280-1600px (stacked controls)
- Full mode: 1600px+ (side-by-side panels)

**Accessibility**:
- All controls: aria-labels and keyboard navigation
- Focus visible: Clear outline states
- Color contrast: WCAG AA compliance minimum
- Keyboard shortcuts: Documented in Help overlay

## Images

**No hero images** - This is a functional control application.

**Icon Assets**:
- Use Heroicons CDN (outline style for inactive, solid for active states)
- Thumbnail placeholders: Generated from first frame of videos, centered crop for images
- Empty state illustrations: Simple line art for "no items" states

**Visual Priorities**:
1. Clarity of controls and immediate feedback
2. Efficient workflow with minimal clicks
3. Professional appearance for church tech operators
4. Reliable, consistent behavior across sessions