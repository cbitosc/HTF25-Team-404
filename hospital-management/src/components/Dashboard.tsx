import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Menu, 
  X, 
  Home, 
  Users, 
  Calendar, 
  FileText, 
  Activity, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Plus,
  Heart,
  Stethoscope,
  ClipboardList,
  TestTube,
  UserCheck
} from 'lucide-react';

interface DashboardProps {
  children: React.ReactNode;
}

const Dashboard: React.FC<DashboardProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <Settings className="h-5 w-5" />;
      case 'doctor': return <Stethoscope className="h-5 w-5" />;
      case 'nurse': return <Heart className="h-5 w-5" />;
      case 'receptionist': return <UserCheck className="h-5 w-5" />;
      case 'lab_technician': return <TestTube className="h-5 w-5" />;
      default: return <Users className="h-5 w-5" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-600';
      case 'doctor': return 'bg-blue-100 text-blue-600';
      case 'nurse': return 'bg-pink-100 text-pink-600';
      case 'receptionist': return 'bg-green-100 text-green-600';
      case 'lab_technician': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Patients', href: '/patients', icon: Users },
    { name: 'Appointments', href: '/appointments', icon: Calendar },
    { name: 'Medical Records', href: '/records', icon: FileText },
    { name: 'Lab Tests', href: '/lab', icon: TestTube },
    { name: 'Staff', href: '/staff', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-slate-900 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-72 flex-col bg-white shadow-2xl">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">Hospital Management</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="flex-1 space-y-1 px-4 py-6">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200"
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-slate-200 pt-6 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">Hospital Management</span>
            </div>
          </div>
          <nav className="mt-8 flex-1 flex flex-col space-y-1 px-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200"
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72 flex flex-col flex-1">
        {/* Top navigation */}
        <div className="sticky top-0 z-10 flex h-16 flex-shrink-0 bg-white/80 backdrop-blur-sm border-b border-slate-200">
          <div className="flex flex-1 justify-between px-6">
            <div className="flex flex-1">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden mr-2"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="flex flex-1 justify-center px-2 lg:ml-6 lg:justify-end">
                <div className="w-full max-w-lg lg:max-w-md">
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                      <Search className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      className="block w-full rounded-xl border-0 bg-slate-50 py-2.5 pl-11 pr-4 text-slate-900 ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all duration-200 sm:text-sm"
                      placeholder="Search patients, appointments..."
                      type="search"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="ml-4 flex items-center space-x-3">
              <Button variant="ghost" size="icon" className="relative hover:bg-slate-100">
                <Bell className="h-5 w-5 text-slate-600" />
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-red-500 rounded-full"></span>
              </Button>
              
              <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user?.role?.replace('_', ' ')}</p>
                </div>
                <Avatar className="h-9 w-9 ring-2 ring-slate-200">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold">
                    {user?.name?.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="icon" onClick={logout} className="hover:bg-slate-100">
                  <LogOut className="h-4 w-4 text-slate-600" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="py-8">
            <div className="mx-auto max-w-7xl px-6">
              {/* User info card */}
              <div className="mb-8">
                <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-blue-50">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-6">
                      <Avatar className="h-20 w-20 ring-4 ring-white shadow-lg">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="text-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold">
                          {user?.name?.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">{user?.name}</h2>
                        <div className="flex items-center space-x-3">
                          <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${getRoleColor(user?.role || '')} shadow-sm`}>
                            {getRoleIcon(user?.role || '')}
                            <span className="ml-2 capitalize">{user?.role?.replace('_', ' ')}</span>
                          </span>
                          {user?.department && (
                            <span className="text-sm text-slate-600 bg-white/60 px-3 py-1.5 rounded-full font-medium">{user.department}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
