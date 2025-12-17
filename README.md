#  THIS PROJECT IS UNDER DEVELOPMENT - Looking for contributors!

# 💼 Freelance Calculator

A comprehensive, modern React-based freelance project calculator built with TypeScript, Vite, and Material Design 3. Perfect for freelancers, consultants, and agencies to create professional quotes with client information, project scopes, and detailed service breakdowns.

![Freelance Calculator Preview](https://img.shields.io/badge/Status-Ready%20for%20Production-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue)
![Vite](https://img.shields.io/badge/Vite-7.3.0-purple)

## ✨ Key Features

### 📊 **Project Calculator**
- **Service Management** - Add unlimited services with hourly rates and time estimates
- **Smart Overhead Calculation** - Configurable overhead percentage with real-time updates
- **Multiple Currency Support** - Professional USD formatting throughout
- **Live Calculations** - Instant updates as you modify services and rates

### 👤 **Client Information Management**
- **Complete Client Profiles** - Name, email, phone, and address storage
- **Persistent Data** - Client information saved across sessions
- **Professional Organization** - Clean, organized client data presentation

### 📝 **Rich Text Project Scope Editor**
- **WYSIWYG Editor** - Syncfusion-style rich text editing experience
- **Full Formatting Support** - Bold, italic, underline, headings, lists, links, tables
- **Professional Toolbar** - Comprehensive formatting options with keyboard shortcuts
- **RTL Prevention** - Advanced text direction handling for consistent left-to-right typing
- **Fullscreen Mode** - Distraction-free editing for detailed project scopes

### 🖨️ **Professional Print System**
- **Client-Ready Quotes** - Professionally formatted PDF-ready documents
- **Timeline Estimates** - Converts hours to weeks (8hrs/day, 5 days/week)
- **Comprehensive Layout** - Includes client info, project scope, services, and pricing
- **Business Terms** - Built-in payment terms and validity periods
- **Signature Section** - Professional signature and date lines

### 🎨 **Modern Design System**
- **Material Design 3** - Google's latest design language implementation
- **Dark/Light Themes** - Automatic system preference detection
- **Responsive Layout** - Optimized for desktop, tablet, and mobile
- **Enterprise-Grade Architecture** - Atomic design system with reusable components
- **Accessibility First** - WCAG compliant with proper ARIA labels

### 🔧 **Developer Experience**
- **TypeScript** - Full type safety with strict configuration
- **Modern React** - Hooks, context, and functional components
- **Component Architecture** - Scalable atomic design pattern
- **Hot Reload** - Instant development feedback with Vite
- **ESLint Integration** - Code quality and consistency enforcement

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ 
- **npm** or **yarn** package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SyntaxSidekick/freelance-calculator.git
   cd freelance-calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
freelance-calculator/
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # Reusable UI components
│   │   ├── ClientPanel.tsx   # Client information management
│   │   ├── ProjectScopePanel.tsx # Rich text editor
│   │   └── PrintModal.tsx    # Professional quote printing
│   ├── design-system/       # Enterprise design system
│   │   ├── tokens/          # Design tokens and CSS variables
│   │   ├── atoms/           # Basic UI building blocks
│   │   └── molecules/       # Composite UI components
│   ├── hooks/              # Custom React hooks
│   │   └── useCalculator.ts # Calculator state management
│   ├── types/              # TypeScript type definitions
│   └── App.tsx             # Main application component
├── public/                 # Static assets
├── dist/                  # Production build output
└── package.json           # Project configuration
```

## 🎯 Usage Guide

### Adding Services

1. Navigate to the **Services** tab
2. Click **"Add Service"** to create a new service item
3. Enter service name, hourly rate, and estimated hours
4. Add optional descriptions for detailed breakdowns
5. Watch totals update automatically with overhead calculations

### Managing Client Information

1. Click the **Client** tab to access client management
2. Fill in client details: name, email, phone, address
3. Information is automatically saved and persists across sessions
4. Client data appears in generated quotes and print outputs

### Creating Project Scope

1. Navigate to the **Project Scope** tab
2. Use the rich text editor to describe project requirements
3. Format text with the comprehensive toolbar:
   - **Bold**, *italic*, underline, strikethrough
   - Headings (H1, H2, H3) and paragraphs
   - Bullet and numbered lists
   - Text alignment options
   - Hyperlinks and tables
4. Use keyboard shortcuts: Ctrl+B (bold), Ctrl+I (italic), etc.
5. Toggle fullscreen mode for distraction-free editing

### Generating Professional Quotes

1. Complete all sections: services, client info, and project scope
2. Click **"Print Quote"** to open the professional quote preview
3. Review the comprehensive layout including:
   - Client contact information
   - Detailed project scope with rich formatting
   - Service timeline estimates (converted from hours to weeks)
   - Transparent pricing breakdown with overhead
   - Professional terms and signature section
4. Click **"Print Quote"** to generate PDF or print directly

## 🔧 Configuration Options

### Overhead Settings

Adjust the default overhead percentage in the calculator panel:
- Configurable from 0% to any percentage
- Applied to subtotal of all services
- Clearly displayed in quote breakdowns

### Customization

The application supports extensive customization:

- **Design Tokens** - Modify colors, typography, spacing in `src/design-system/tokens/`
- **Component Styles** - Update component-specific styles in individual component files
- **Business Terms** - Modify default quote terms in `PrintModal.tsx`
- **Currency Format** - Update currency formatting in utility functions

## 🌟 Advanced Features

### Time Estimation Logic

The calculator uses intelligent time estimation:
- Converts hours to days (8-hour workdays)
- Rounds up days to weeks (5-day work weeks)
- Examples:
  - 20 hours → 1 week
  - 54 hours → 2 weeks
  - Always conservative estimates

### Rich Text Editor Features

Built with advanced RTL prevention and professional editing:
- Aggressive left-to-right text enforcement
- Smart paste handling with HTML cleanup
- Undo/redo functionality with history management
- Table insertion with customizable dimensions
- Format painter for consistent styling

### Design System Architecture

Enterprise-grade component system:
- **Atomic Design** - Atoms → Molecules → Organisms → Templates
- **Design Tokens** - Centralized design decisions
- **Component Variants** - Flexible, reusable components
- **Theme Support** - Light/dark mode with CSS custom properties

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 7.3.0 for lightning-fast development
- **Styling**: CSS-in-CSS with Material Design 3 tokens
- **State Management**: React Hooks and Context API
- **Type Safety**: Strict TypeScript configuration
- **Code Quality**: ESLint with React and TypeScript rules
- **Development**: Hot module replacement and fast refresh

## 📋 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode requirements
- Use the existing component architecture patterns
- Maintain accessibility standards (WCAG 2.1)
- Add appropriate type definitions for new features
- Test in multiple browsers and screen sizes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support & Contact

- **GitHub Issues**: [Report bugs or request features](https://github.com/SyntaxSidekick/freelance-calculator/issues)
- **Email**: riad@riadkilani.com
- **Documentation**: Comprehensive inline documentation and type definitions

## 🎖️ Acknowledgments

- **Material Design 3** - Google's design system providing the visual foundation
- **React Team** - For the incredible framework and developer experience
- **Vite Team** - For blazing-fast build tooling
- **TypeScript Team** - For bringing type safety to JavaScript

---

**Built with ❤️ by SyntaxSidekick**

*Perfect for freelancers who want to create professional quotes quickly and efficiently.*
