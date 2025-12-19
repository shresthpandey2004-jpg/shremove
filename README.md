# ShreMove - Smart Truck Transportation Management System

A professional, production-ready web application for truck transportation management built with Next.js, TypeScript, and Tailwind CSS.

## 🚚 Features

### Public Website
- Modern SaaS landing page
- Service information (FTL, Container, Industrial)
- How it works section
- Contact and demo request forms

### User Roles
- **Admin**: Full system access, fleet management, booking management, analytics
- **Client**: Book trucks, track shipments, view invoices, manage profile
- **Driver**: View assigned trips, update trip status (demo role)

### Core Functionality
- **Truck Booking System**: Complete booking flow with pricing estimation
- **Fleet Management**: Add/edit trucks, track availability and status
- **Real-time Tracking**: Live GPS tracking simulation with route information
- **Invoice & Billing**: Automated invoice generation with GST compliance
- **Analytics Dashboard**: Revenue charts, truck utilization, performance metrics

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Charts**: Recharts for analytics visualization
- **Icons**: Lucide React
- **Authentication**: JWT simulation (demo)
- **Database**: MongoDB ready (using dummy data for demo)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shremove
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 Demo Accounts

### Admin Login
- Email: `admin@shremove.com`
- Password: `admin123`
- Access: Full admin dashboard with fleet management

### Client Login  
- Email: `client@example.com`
- Password: `client123`
- Access: Client dashboard with booking and tracking

### Driver Login
- Email: `driver@shremove.com` 
- Password: `driver123`
- Access: Driver dashboard with trip management

## 🎯 Key Pages

### Public Pages
- `/` - Landing page
- `/book-truck` - Truck booking system
- `/auth/login` - Authentication

### Admin Dashboard
- `/admin/dashboard` - Overview with stats and charts
- `/admin/bookings` - Booking management and assignment
- `/admin/fleet` - Truck fleet management
- `/admin/drivers` - Driver management
- `/admin/analytics` - Business analytics

### Client Dashboard
- `/client/dashboard` - Client overview
- `/client/bookings` - My bookings
- `/client/tracking` - Live shipment tracking
- `/client/invoices` - Billing and invoices

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin dashboard pages
│   ├── client/            # Client dashboard pages
│   ├── auth/              # Authentication pages
│   └── book-truck/        # Booking system
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── admin/            # Admin-specific components
│   └── landing/          # Landing page components
├── lib/                  # Utilities and helpers
│   ├── utils.ts          # Common utilities
│   └── dummy-data.ts     # Demo data
└── types/                # TypeScript type definitions
```

## 🎨 Design Features

- **Professional UI**: Clean, modern design suitable for business use
- **Responsive**: Mobile-first design that works on all devices
- **Accessible**: WCAG compliant components with proper ARIA labels
- **Dark Mode Ready**: CSS variables setup for easy theme switching
- **Consistent**: Unified design system with Tailwind CSS

## 📊 Business Features

### Booking Management
- Multi-step booking process
- Real-time price calculation
- Truck type selection (FTL, Container, Industrial)
- Automatic booking ID generation

### Fleet Operations
- Truck availability tracking
- Maintenance scheduling
- Driver assignment
- Location monitoring

### Financial Management
- Automated invoice generation
- GST calculation
- Payment status tracking
- Revenue analytics

### Customer Experience
- Real-time shipment tracking
- SMS/Email notifications (simulated)
- Digital invoice delivery
- Customer support integration

## 🔧 Customization

### Adding New Features
1. Create new components in `src/components/`
2. Add new pages in `src/app/`
3. Update types in `src/types/`
4. Add dummy data in `src/lib/dummy-data.ts`

### Styling
- Modify `tailwind.config.ts` for theme customization
- Update CSS variables in `src/app/globals.css`
- Use Tailwind classes for consistent styling

### Data Integration
- Replace dummy data with real API calls
- Add database models matching TypeScript interfaces
- Implement authentication with JWT or OAuth

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
```bash
npm run build
npm start
```

## 📝 Environment Variables

Create a `.env.local` file:
```env
NEXTAUTH_SECRET=your-secret-key
MONGODB_URI=your-mongodb-connection
JWT_SECRET=your-jwt-secret
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@shremove.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

---

**ShreMove** - Digitizing truck transportation operations with modern technology.