# Dexter D. Rebong - Student Portfolio

A modern, interactive student portfolio website showcasing projects, certifications, education, and personal information. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Responsive Design** - Mobile-friendly interface with smooth animations
- **Horizontal Scroll Navigation** - Seamless section navigation with keyboard and mouse support
- **Interactive Sections**:
  - **Home/Hero** - Personal introduction and overview
  - **Projects** - Featured projects with detailed modals
    - Knowledge Management System (KMS)
    - Robolan Junkman (Combat Robotics)
    - DeskVision (Computer Vision)
  - **Certifications** - Professional certifications with Google Drive integration
  - **Education** - Educational timeline and achievements
  - **Personal** - Contact information and social media links

- **Dark Theme** - Modern dark mode with accent color highlights
- **Smooth Animations** - Fade-in and staggered animations throughout
- **Modal Views** - Detailed information displays for projects and certifications

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 16.0.10 with Turbopack
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1.9
- **Component Library**: Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod Validation
- **Charts**: Recharts
- **Animations**: Custom CSS animations + Tailwind animations

## 📋 Prerequisites

- Node.js 18+ (with npm or pnpm)
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Dexterrrrrrrrr/student-portfolio.git
cd student-portfolio
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Run Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the portfolio.

### 4. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
student-portfolio/
├── app/                          # Next.js app directory
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page with scroll container
├── components/                   # React components
│   ├── hero-section.tsx         # Home section
│   ├── projects-section.tsx     # Projects showcase
│   ├── certifications-section.tsx # Certifications
│   ├── education-section.tsx    # Education timeline
│   ├── personal-info-section.tsx # Contact information
│   ├── navigation.tsx           # Top navigation bar
│   ├── theme-provider.tsx       # Theme configuration
│   └── ui/                      # Reusable UI components
├── hooks/                        # Custom React hooks
├── lib/                          # Utility functions
├── public/                       # Static assets
├── styles/                       # Global styles
└── package.json                 # Dependencies and scripts
```

## 🎨 Customization

### Updating Content

1. **Projects**: Edit `components/projects-section.tsx`
2. **Certifications**: Edit `components/certifications-section.tsx`
3. **Education**: Edit `components/education-section.tsx`
4. **Personal Info**: Edit `components/personal-info-section.tsx`

### Theme Colors

Color variables are defined in `app/globals.css` using OKLch color space for better color management.

## 📱 Responsive Design

The portfolio is fully responsive and works on:
- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (320px - 767px)

## 🔗 Links

- **GitHub**: [Dexterrrrrrrrr](https://github.com/Dexterrrrrrrrr)
- **LinkedIn**: [rebong-dexter-d-6b94043a0](https://www.linkedin.com/in/rebong-dexter-d-6b94043a0)
- **Email**: dimanrebong41@gmail.com
- **Phone**: 0991-515-8514 / 0910-441-1030

## 📈 Performance

- **Framework**: Next.js 16 with Turbopack for fast builds
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component
- **CSS Optimization**: Tailwind CSS with PurgeCSS
- **Analytics**: Vercel Analytics integrated

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Dexter D. Rebong**
- Computer Science Student at Laguna State Polytechnic University
- Specialization: Intelligent Systems
- Location: Victoria, Laguna, Philippines

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Vercel](https://vercel.com/)

---

**Last Updated**: December 2025
