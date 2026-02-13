# JobPortal - Modern Job Search Platform

A beautiful, modern job portal frontend built with Next.js, TypeScript, and Tailwind CSS. This application provides a comprehensive job search experience for both job seekers and employers.

## 🌟 Features

- **Job Listings**: Browse and search through curated job opportunities
- **Advanced Search**: Filter jobs by location, type, salary, and more
- **Company Profiles**: Explore companies and their open positions
- **User Dashboard**: Manage applications, saved jobs, and profile
- **Responsive Design**: Optimized for all device sizes
- **Modern UI**: Clean, professional interface with excellent UX

## 🚀 Tech Stack

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Components**: Headless UI
- **Date Handling**: date-fns
- **Utilities**: clsx for conditional classes

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── companies/         # Companies listing page
│   ├── dashboard/         # User dashboard
│   ├── jobs/[id]/        # Individual job details
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   ├── SearchBar.tsx      # Job search component
│   └── JobCard.tsx        # Job listing card
├── data/                  # Mock data
│   └── mockData.ts        # Sample jobs and companies
├── types/                 # TypeScript definitions
│   └── index.ts           # Type definitions
└── styles/
    └── globals.css        # Global styles
```

## 🎨 Key Components

### Header
- Responsive navigation with mobile menu
- User authentication state
- Company logo and branding

### SearchBar
- Job title and location search
- Advanced filtering options
- Real-time search results

### JobCard
- Job details display
- Company information
- Apply and save functionality
- Featured job highlighting

### Dashboard
- User profile management
- Application tracking
- Saved jobs management
- Activity overview

## 💼 Mock Data

The application includes realistic mock data featuring:
- 6+ sample job listings across different industries
- 3 company profiles with detailed information
- Sample user profiles for job seekers
- Various job types (full-time, part-time, contract, remote)

## 🏗️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Development

- **Hot Reload**: Automatic page refresh on file changes
- **TypeScript**: Full type safety and IntelliSense
- **ESLint**: Code linting and formatting
- **Tailwind CSS**: Utility-first styling approach

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile devices (320px - 767px)

## 🎯 Future Enhancements

- Authentication integration
- Backend API connection
- Advanced filtering and sorting
- Real-time notifications
- Application management system
- Employer job posting interface

## 📄 License

This project is licensed under the MIT License.
