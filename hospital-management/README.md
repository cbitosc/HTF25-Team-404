# MediCare Pro - Hospital Management System

A comprehensive hospital management system built with React, TypeScript, and Tailwind CSS. This system provides role-based access for different stakeholders in a hospital environment.

## Features

### 🏥 **Multi-Role Support**
- **Admin**: Complete system oversight and management
- **Doctor**: Patient care, appointments, and medical records
- **Nurse**: Patient monitoring and care coordination
- **Receptionist**: Patient registration and appointment scheduling
- **Lab Technician**: Laboratory test management and results

### 📋 **Core Functionality**
- **Patient Management**: Complete patient profiles with medical history, allergies, and emergency contacts
- **Appointment Scheduling**: Efficient booking system with doctor availability
- **Medical Records**: Secure storage and access to patient medical information
- **Staff Coordination**: Seamless communication between different departments
- **Dashboard Analytics**: Role-specific insights and statistics

### 🎨 **Modern UI/UX**
- Responsive design that works on all devices
- Clean, professional interface using Tailwind CSS
- shadcn/ui components for consistent design
- Dark/light mode support
- Intuitive navigation and user experience

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React Context API
- **Icons**: Lucide React
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hospital-management
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Demo Credentials

The application includes demo users for testing different roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | password |
| Doctor | sarah.johnson@hospital.com | password |
| Nurse | emily.chen@hospital.com | password |
| Receptionist | mike.wilson@hospital.com | password |
| Lab Technician | lisa.brown@hospital.com | password |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Dashboard.tsx   # Main dashboard layout
│   ├── LoginPage.tsx   # Authentication page
│   └── ...
├── contexts/           # React Context providers
│   └── AuthContext.tsx # Authentication context
├── types/              # TypeScript type definitions
│   └── index.ts
├── lib/                # Utility functions
│   └── utils.ts
└── App.tsx             # Main application component
```

## Key Features

### 🔐 **Authentication System**
- Role-based access control
- Secure login with session management
- User profile management

### 👥 **Patient Management**
- Complete patient profiles
- Medical history tracking
- Allergy and emergency contact information
- Search and filter capabilities

### 📅 **Appointment Scheduling**
- Doctor availability management
- Patient appointment booking
- Status tracking (Scheduled, Confirmed, In Progress, Completed)
- Appointment types (Consultation, Follow-up, Routine Checkup, Emergency)

### 📊 **Dashboard Analytics**
- Role-specific statistics
- Recent activity tracking
- Quick action buttons
- Real-time updates

### 🎯 **User Experience**
- Intuitive navigation
- Responsive design
- Professional medical interface
- Accessibility considerations

## Future Enhancements

- [ ] Medical records management system
- [ ] Lab test ordering and results
- [ ] Staff management interface
- [ ] Real-time notifications
- [ ] Integration with external systems
- [ ] Mobile application
- [ ] Advanced reporting and analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the development team or create an issue in the repository.

---

**MediCare Pro** - Streamlining healthcare management for better patient care.