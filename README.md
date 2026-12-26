# DigiTools Platform

A digital tools platform offering a curated collection of premium digital products designed to boost productivity and creativity.

## 🚀 Live Demo

Check out the live site: [https://digitals-tools-platform.netlify.app/](https://digitals-tools-platform.netlify.app/)

## 📋 Overview

DigiTools Platform is a React + Vite-based web application that provides access to premium digital tools including AI writing assistants, design templates, stock assets, automation tools, resume builders, and social media content kits. The platform features a seamless shopping experience with cart functionality, pricing plans, and a smooth onboarding flow.

## 🌟 Key Features

- **6 Premium Digital Tools**: AI Writing Pro, Design Templates Pack, Premium Stock Assets, Automation Toolkit, Resume Builder Pro, and Social Media Content Kit
- **Interactive Tool Browser**: Browse tools with tabs (Products/Cart), search, and filter functionality
- **Shopping Cart**: Add/remove tools, proceed to checkout, and view totals
- **Responsive Design**: Fully responsive layout working on mobile and desktop
- **Tailwind CSS Styling**: Modern UI with violet/purple color theme
- **React State Management**: Real-time cart updates and tool interactions

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite 8** - Build tool and dev server
- **Tailwind CSS 4** - Styling framework
- **React Icons** - Icon set
- **Axios** - API requests

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start development server with HMR |
| `build` | Build for production |
| `preview` | Preview production build locally |
| `lint` | Run ESLint for code quality |

## 📱 Pages & Components

### Homepage Sections

- **Hero**: Main headline with "Supercharge Your Digital Workflow" message and CTA buttons
- **Tools**: Browse premium tools with tabbed interface (Products vs Cart)
- **Steps**: 3-step onboarding process (Create Account → Choose Products → Start Creating)
- **Pricing**: 3-tier pricing (Basic $9/mo, Pro $29/mo, Enterprise $99/mo)
- **CTA**: Free trial offer with "14-day free trial · No credit card required · Cancel anytime"
- **Footer**: Brand info, product links, company resources, and social links

### Key Components

- **Navbar**: Navigation with cart badge and mobile menu
- **Hero**: Hero section with banner image and action buttons
- **Tools/ToolsCard**: Tool catalog with "Buy Now" functionality
- **Tools/CartItem**: Cart item display with remove functionality
- **Steps**: Step-by-step guide illustrations
- **Pricing**: Pricing plan cards
- **CTA**: Call-to-action section
- **Footer**: Site footer with links and social media

## 📂 Project Structure

```
src/
├── components/
│   ├── CTA/
│   ├── Footer/
│   ├── Hero/
│   ├── Navbar/
│   ├── Pricing/
│   ├── Steps/
│   └── Tools/
│       ├── ToolsCard.jsx
│       ├── Tools.jsx
│       └── CartItem.jsx
├── App.jsx (main component, fetches tools from /tools.json)
├── main.jsx (entry point)
└── index.html
```

## 🔧 Setup & Installation

```bash
# Clone the repository
git clone https://github.com/for-sifad/15_DIGITOOLS_PLATFORM.git

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 API Endpoints

- `GET /tools.json` - Returns array of 6 premium digital tools with details (icon, name, description, price, features, badge)

## 📸 Screenshots

![Hero Section](https://digitals-tools-platform.netlify.app/ - hero section)
![Tools Section](https://digitals-tools-platform.netlify.app/ - tools section)
![Pricing Plans](https://digitals-tools-platform.netlify.app/ - pricing section)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and all rights reserved.

## 👥 Authors

- **for-sifad** - Initial work

## 🙏 Acknowledgments

- Built with React + Vite
- Styled with Tailwind CSS
- Icons from React Icons
- Inspired by modern SaaS landing pages