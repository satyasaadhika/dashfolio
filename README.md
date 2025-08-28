# Portfolio Dashboard

## Overview

This is a modern, responsive portfolio website built as a single-page application (SPA) using HTML, CSS, and JavaScript. The project features a dashboard-style navigation interface with smooth scrolling between sections including Home, About, Skills, Projects, and Contact. The design emphasizes clean aesthetics with a professional color scheme and modern typography using the Inter font family.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with  JavaScript using a class-based architecture (`PortfolioApp`) that manages navigation, animations, and user interactions
- **Modular CSS**: Separated into main styles (`main.css`) and responsive styles (`responsive.css`) for better maintainability
- **Component-based Navigation**: Dashboard-style sidebar navigation with active state management and mobile-responsive hamburger menu
- **Responsive Design**: Mobile-first approach with breakpoints for tablet (1024px), desktop (1200px), and large desktop (1440px) viewports

### Design System
- **CSS Custom Properties**: Comprehensive design token system for colors, typography, and spacing ensuring consistent styling
- **Color Palette**: Professional blue-based primary colors with gray neutrals and accent colors for success/error states
- **Typography Scale**: Systematic font sizing from extra-small (0.75rem) to 5xl (3rem) using the Inter font family
- **Grid Layouts**: CSS Grid for project galleries and skill sections with auto-fit responsive columns

### JavaScript Architecture
- **Event-Driven**: Uses event listeners for navigation, form handling, and smooth scrolling
- **Intersection Observer**: Implements scroll-triggered animations and section visibility detection
- **State Management**: Tracks current section, navigation state, and animation states within the main class
- **Progressive Enhancement**: Graceful degradation for JavaScript-disabled environments

### Animation System
- **CSS Transitions**: Smooth hover effects and state changes using CSS transitions
- **Scroll-triggered Animations**: Skill bar animations and content reveals based on viewport intersection
- **Mobile-optimized**: Reduced motion considerations and touch-friendly interactions

## External Dependencies

### CDN Resources
- **Google Fonts**: Inter font family (weights 300-700) for typography
- **Font Awesome 6.0.0**: Icon library for navigation and UI elements
- **http-server**: Development server for local hosting (Node.js dependency)

### Development Tools
- **Package Management**: npm with basic package.json configuration
- **Local Development**: http-server for serving static files during development

### Browser Requirements
- **Modern Browser Support**: Requires browsers with CSS Grid, CSS Custom Properties, and Intersection Observer API support
- **Progressive Enhancement**: Core functionality available without JavaScript, enhanced experience with JavaScript enabled