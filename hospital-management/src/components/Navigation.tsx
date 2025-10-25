import React from 'react';
import { Button } from './ui/button';
import { 
  Home, 
  Users, 
  Calendar, 
  FileText, 
  TestTube, 
  Settings 
} from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'records', label: 'Records', icon: FileText },
    { id: 'lab', label: 'Lab Tests', icon: TestTube },
    { id: 'staff', label: 'Staff', icon: Settings },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {navigationItems.map((item) => (
        <Button
          key={item.id}
          variant={currentPage === item.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onPageChange(item.id)}
          className="flex items-center space-x-2"
        >
          <item.icon className="h-4 w-4" />
          <span>{item.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default Navigation;
