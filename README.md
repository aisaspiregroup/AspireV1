# AIS Aspire Industrial Solutions

A modern, responsive website for AIS Aspire Industrial Solutions LLP - a leading provider of steel plant operations, maintenance, and industrial services.

## 🏭 About

AIS Aspire Industrial Solutions LLP is an ISO 9001:2015 certified company providing high-quality, safe, and cost-effective industrial services across the steel sector. With over 2000 professionals, we support leading steel industry clients.

## ✨ Features

- **Responsive Design**: Modern, mobile-first design that works on all devices
- **Interactive Timeline**: Collapsible experience timeline organized by year
- **Project Portfolio**: Comprehensive showcase of current and past projects
- **Contact Forms**: Integrated contact forms with email functionality
- **Professional UI**: Built with modern web technologies and best practices

## 🚀 Technologies Used

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Shadcn/ui components
- **Backend**: Express.js server with Resend email integration
- **Build Tool**: Vite for fast development and optimized builds
- **Package Manager**: npm with comprehensive dependency management

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── NavBar.tsx      # Navigation component
│   └── ProgressIndicator.tsx
├── pages/              # Main page components
│   ├── Index.tsx       # Home page with contact form
│   ├── Projects.tsx    # Projects and experience timeline
│   ├── VisionMission.tsx # Company vision and mission
│   └── NotFound.tsx    # 404 error page
├── lib/                # Utility functions and configurations
│   ├── email.ts        # Email service integration
│   ├── validations.ts  # Form validation schemas
│   └── utils.ts        # Helper functions
└── hooks/              # Custom React hooks
```

## 🏗️ Current Projects

### Coke Oven Plants
- **Kirloskar Ferrous Industries Limited**: 0.2 MTPA (44 Ovens)
- **Jindal SAW Limited**: 0.42 MTPA (90 Ovens)
- **Rashmi Metalics Limited**: 0.5 MTPA (104 Ovens)
- **Kalyani Steel Limited**: 0.2 MTPA Heat Recovery Indian Design
- **JSW Salem**: 0.5 MTPA (120 Ovens)
- **JSW BPSL**: 0.42 MTPA (96 Ovens)

### Pellet Plants
- **JSW Ispat Special Products Ltd**: 3.0 MTPA (Straight Grade)

### Rolling Mills
- Multiple JSW BPSL locations across India

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/abhishekxdev/AISASPIRE.git
cd AISASPIRE

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Resend API key and email settings

# Start development servers
npm run dev:full
```

### Available Scripts
- `npm run dev` - Start frontend development server
- `npm run server` - Start backend API server
- `npm run dev:full` - Start both frontend and backend
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📧 Email Setup

The contact forms use Resend for email delivery. See [RESEND_SETUP.md](./RESEND_SETUP.md) for detailed setup instructions.

## 🌐 Deployment

The project can be deployed to any static hosting service (Vercel, Netlify, etc.) for the frontend and any Node.js hosting service for the backend.

## 📱 Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interactions
- Fast loading times

## 🔧 Customization

- Easy to modify company information
- Simple to add new projects
- Configurable color schemes
- Modular component architecture

## 📄 License

This project is proprietary software for AIS Aspire Industrial Solutions LLP.

## 🤝 Contributing

For internal development and updates only.

## 📞 Contact

- **Phone**: +91 9894429728 / 7781807711 / 9952632404
- **Email**: aspire@aisgroup.net.in
- **Address**: Flat No A-1, Chola Chendhur Apartment, Azhgar Nagar, Nagarmalai Main Road, Alagapuram, Pudur, Dist- Salem, Tamilnadu, Pin – 636016

---

Built with ❤️ for AIS Aspire Industrial Solutions LLP
