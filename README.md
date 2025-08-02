# Video Template System

A modern web application for creating professional videos using customizable templates. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎥 Video Selection for Coding Challenge

**Selected Video Type:** SaaS Product Demo (20-second animated demo)

**Inspired by:** Professional SaaS demo videos with clean UI motion graphics and minimal text overlays

**Video Structure (20 seconds):**
- **0-2s:** Product name/logo animation - Establish brand identity
- **2-6s:** Rotating or moving UI/product render - Showcase interface  
- **6-10s:** Key feature highlights overlay - Deliver value message
- **10-14s:** Animation or mock-usage scene - Show benefit in action
- **14-16s:** Button-style text (e.g. "Try Now") - Prompt interaction
- **16-20s:** Logo and tagline animation - Reinforce branding

**Template Customization Options:**
- App/Product name and brand details
- Key features (up to 3 features)
- Use case description
- Call-to-action text
- Visual customization (primary, secondary, accent colors)
- Demo scene selection (Dashboard, Analytics, Collaboration, Mobile)
- Social media handle
- Real-time preview of template structure with color-coded segments

**Why This Template Works:**
- ✅ Clean UI-first visuals with minimal distractions
- ✅ Smooth micro-animations that keep attention
- ✅ No voice-over needed - text + visuals convey the message
- ✅ Paced for attention - each segment delivers at a crisp rhythm
- ✅ Perfect for SaaS products, apps, and digital services

## Features

- **Template Library**: Browse and search through a collection of video templates
- **Category Filtering**: Filter templates by category (SaaS, Product, Intro, Showcase, CTA, etc.)
- **Advanced Template Customization**: Customize templates with product-specific content, branding, and visual styling
- **Timeline Editor**: Add templates to a timeline and arrange them in sequence
- **Video Preview**: Preview your video composition with playback controls
- **Export Functionality**: Export your final video (UI ready for backend integration)
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode Support**: Built-in dark/light theme support

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/fi-taa/video-template-system.git
cd video-template-system
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Browse Templates**: Use the search bar and category filter to find templates
2. **Preview Template**: Click the "Preview" button to see template structure and customization options
3. **Customize**: Fill in product details, features, branding, and colors
4. **Add to Timeline**: Click "Add to Timeline" to add the customized template
5. **Arrange Segments**: Templates are automatically arranged in sequence
6. **Preview**: Use the play button to preview your video
7. **Export**: Click the "Export Video" button to download your final video

## Project Structure
 -- to be updated --

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Template Architecture

The system implements a flexible template architecture:

1. **Template Definition**: Templates include structure information with time segments and type definitions
2. **Advanced Customization Interface**: Modal-based customization with organized sections for different content types
3. **Timeline Integration**: Customized templates integrate seamlessly with the timeline
4. **Export Ready**: Templates are structured for easy video generation with all customization data

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
