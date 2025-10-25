import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  Calendar, 
  FileText, 
  TestTube, 
  Settings, 
  Stethoscope, 
  Heart, 
  UserCheck,
  Activity,
  TrendingUp,
  Clock,
  AlertCircle,
  Phone
} from 'lucide-react';

const RoleDemo: React.FC = () => {
  const { user } = useAuth();

  const getRoleFeatures = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { icon: Users, title: 'System Overview', description: 'Complete hospital statistics and analytics' },
          { icon: Settings, title: 'User Management', description: 'Manage all staff accounts and permissions' },
          { icon: TrendingUp, title: 'Performance Metrics', description: 'Hospital performance and efficiency reports' },
          { icon: Activity, title: 'System Monitoring', description: 'Real-time system health and alerts' }
        ];
      
      case 'doctor':
        return [
          { icon: Stethoscope, title: 'Patient Consultations', description: 'Diagnose and treat patients' },
          { icon: FileText, title: 'Medical Records', description: 'Access and update patient medical history' },
          { icon: Calendar, title: 'Appointment Management', description: 'View and manage patient appointments' },
          { icon: TestTube, title: 'Lab Orders', description: 'Order and review laboratory tests' }
        ];
      
      case 'nurse':
        return [
          { icon: Heart, title: 'Patient Care', description: 'Monitor and care for assigned patients' },
          { icon: Activity, title: 'Vital Signs', description: 'Record and track patient vital signs' },
          { icon: AlertCircle, title: 'Medication Management', description: 'Administer medications and track schedules' },
          { icon: Users, title: 'Patient Communication', description: 'Coordinate with patients and families' }
        ];
      
      case 'receptionist':
        return [
          { icon: UserCheck, title: 'Patient Registration', description: 'Register new patients and update information' },
          { icon: Calendar, title: 'Appointment Scheduling', description: 'Schedule and manage patient appointments' },
          { icon: Phone, title: 'Patient Communication', description: 'Handle patient calls and inquiries' },
          { icon: FileText, title: 'Insurance Verification', description: 'Verify patient insurance coverage' }
        ];
      
      case 'lab_technician':
        return [
          { icon: TestTube, title: 'Lab Tests', description: 'Perform laboratory tests and procedures' },
          { icon: FileText, title: 'Test Results', description: 'Generate and review test results' },
          { icon: Clock, title: 'Sample Processing', description: 'Process and analyze patient samples' },
          { icon: AlertCircle, title: 'Quality Control', description: 'Maintain lab equipment and standards' }
        ];
      
      default:
        return [];
    }
  };

  const getRoleStats = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { label: 'Total Patients', value: '1,247', change: '+12%' },
          { label: 'Active Staff', value: '45', change: '+2%' },
          { label: 'Today\'s Appointments', value: '23', change: '+3%' },
          { label: 'System Uptime', value: '99.9%', change: 'Stable' }
        ];
      
      case 'doctor':
        return [
          { label: 'Today\'s Patients', value: '12', change: '4 completed' },
          { label: 'Pending Consultations', value: '5', change: 'Next: 2:30 PM' },
          { label: 'Lab Results', value: '3', change: 'Awaiting review' },
          { label: 'Prescriptions', value: '8', change: 'Today' }
        ];
      
      case 'nurse':
        return [
          { label: 'Patients Under Care', value: '8', change: 'All stable' },
          { label: 'Medications Due', value: '12', change: 'Next 2 hours' },
          { label: 'Vital Signs Recorded', value: '15', change: 'Today' },
          { label: 'Patient Calls', value: '6', change: 'Handled' }
        ];
      
      case 'receptionist':
        return [
          { label: 'New Registrations', value: '7', change: 'Today' },
          { label: 'Appointments Scheduled', value: '18', change: 'This week' },
          { label: 'Check-ins', value: '23', change: 'Today' },
          { label: 'Phone Calls', value: '45', change: 'Handled' }
        ];
      
      case 'lab_technician':
        return [
          { label: 'Tests Pending', value: '8', change: '2 urgent' },
          { label: 'Tests Completed', value: '15', change: 'Today' },
          { label: 'Results Ready', value: '12', change: 'Awaiting delivery' },
          { label: 'Equipment Status', value: '100%', change: 'All operational' }
        ];
      
      default:
        return [];
    }
  };

  return (
    <div className="space-y-8">
      {/* Role-specific Features */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Your {user?.role?.replace('_', ' ').toUpperCase()} Dashboard
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {getRoleFeatures().map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Role-specific Statistics */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Your Performance Metrics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {getRoleStats().map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-green-600">{stat.change}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Quick Actions
        </h3>
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {getRoleFeatures().slice(0, 4).map((feature, index) => (
                <Button key={index} variant="outline" className="h-20 flex flex-col space-y-2">
                  <feature.icon className="h-6 w-6" />
                  <span className="text-sm">{feature.title}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RoleDemo;
