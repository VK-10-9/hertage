# Hubballi-Dharwad Cultural Guide

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/king109vk-gmailcoms-projects/v0-hubballi-dharwad-saa-s)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

A comprehensive digital platform for exploring and managing the rich cultural heritage of Hubballi-Dharwad twin cities in Karnataka, India. Discover sacred temples, heritage hotels, and cultural events with bilingual support (English and Kannada).

## 🌟 Features

### For Visitors
- **Explore Cultural Sites**: Browse through 50+ temples and 25+ heritage hotels
- **Interactive Map**: Navigate cultural locations with integrated mapping
- **Event Discovery**: Stay updated with 100+ cultural events and festivals
- **Search & Filter**: Advanced search with era-based filtering for temples
- **Bilingual Interface**: Full support for English and Kannada languages
- **User Profiles**: Personalized experience with profile management

### For Partners & Administrators
- **Multi-Role Authentication**: Separate dashboards for admins, hotel partners, temple authorities, and event organizers
- **Content Management**: Dedicated dashboards for managing listings and events
- **Analytics**: Track visitor engagement and site performance
- **Notification System**: Real-time updates and announcements

### Technical Features
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Performance Optimized**: Next.js 15 with App Router for fast loading
- **Accessibility**: WCAG compliant design with proper ARIA labels
- **SEO Friendly**: Optimized meta tags and structured data

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/hubballi-dharwad-guide.git
   cd hubballi-dharwad-guide
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard
│   ├── auth/              # Authentication pages
│   ├── events/            # Events listing and details
│   ├── hotels/            # Hotels listing and details
│   ├── temples/           # Temples listing and details
│   ├── map/               # Interactive map page
│   ├── profile/           # User profile management
│   └── settings/          # Application settings
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   └── functional-navbar.tsx # Main navigation
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
└── public/               # Static assets
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Package Manager**: pnpm
- **Deployment**: Vercel

## 🌐 Supported Languages

- **English (en)**
- **Kannada (kn)** - Native script support

## 👥 User Roles

1. **Visitor**: Browse and explore cultural content
2. **Administrator**: Full platform management
3. **Hotel Partner**: Manage hotel listings and bookings
4. **Temple Authority**: Manage temple information and events
5. **Event Organizer**: Create and manage cultural events

## 📱 Pages Overview

- **Home**: Featured cultural sites and upcoming events
- **Temples**: Comprehensive temple directory with historical details
- **Hotels**: Heritage accommodation listings
- **Events**: Cultural events and festivals calendar
- **Map**: Interactive geographical navigation
- **Search**: Advanced search across all content
- **Profile**: User account management
- **Settings**: Application preferences
- **Admin Dashboard**: Content and user management
- **Auth Pages**: Sign in, sign up, password recovery

## 🎨 Design System

The application uses a carefully crafted design system:

- **Typography**: Cinzel for headings, Crimson Text for body, Noto Sans Kannada for regional script
- **Color Palette**: Heritage-inspired colors with dark/light theme support
- **Components**: Consistent UI components built on Radix UI
- **Responsive**: Mobile-first responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [v0.dev](https://v0.dev) for rapid prototyping
- Cultural content sourced from local heritage experts
- Icons provided by [Lucide](https://lucide.dev)
- UI components from [shadcn/ui](https://ui.shadcn.com)

## 📞 Contact

For questions or support, please reach out to the development team.

---

**Explore the rich cultural heritage of Hubballi-Dharwad! 🏛️✨**
