import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Calendar, 
  Clock, 
  User, 
  Stethoscope, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  Filter,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Phone,
  Mail
} from 'lucide-react';

const AppointmentScheduling: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showNewAppointment, setShowNewAppointment] = useState(false);

  // Mock appointment data
  const appointments = [
    {
      id: 1,
      patient: {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+1 (555) 123-4567',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      doctor: {
        id: 1,
        name: 'Dr. Sarah Johnson',
        department: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face'
      },
      date: '2024-01-25',
      time: '09:00',
      duration: 30,
      type: 'Consultation',
      status: 'Scheduled',
      notes: 'Regular checkup for hypertension management',
      createdAt: '2024-01-20'
    },
    {
      id: 2,
      patient: {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+1 (555) 234-5678',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      },
      doctor: {
        id: 1,
        name: 'Dr. Sarah Johnson',
        department: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face'
      },
      date: '2024-01-25',
      time: '10:30',
      duration: 45,
      type: 'Follow-up',
      status: 'Confirmed',
      notes: 'Follow-up appointment for asthma treatment',
      createdAt: '2024-01-21'
    },
    {
      id: 3,
      patient: {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike.johnson@email.com',
        phone: '+1 (555) 345-6789',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      doctor: {
        id: 2,
        name: 'Dr. Emily Chen',
        department: 'General Medicine',
        avatar: 'https://images.unsplash.com/photo-1594824388852-8b5b0b5b5b5b?w=150&h=150&fit=crop&crop=face'
      },
      date: '2024-01-25',
      time: '14:00',
      duration: 30,
      type: 'Routine Checkup',
      status: 'In Progress',
      notes: 'Annual physical examination',
      createdAt: '2024-01-22'
    },
    {
      id: 4,
      patient: {
        id: 4,
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        phone: '+1 (555) 456-7890',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      doctor: {
        id: 3,
        name: 'Dr. Michael Brown',
        department: 'Orthopedics',
        avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face'
      },
      date: '2024-01-25',
      time: '15:30',
      duration: 60,
      type: 'Emergency',
      status: 'Completed',
      notes: 'Knee pain consultation',
      createdAt: '2024-01-23'
    }
  ];

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || appointment.status.toLowerCase().replace(' ', '_') === selectedStatus;
    const matchesDate = appointment.date === selectedDate;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Scheduled': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'Confirmed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'In Progress': return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      case 'Completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Cancelled': return <XCircle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Consultation': return 'bg-purple-100 text-purple-800';
      case 'Follow-up': return 'bg-blue-100 text-blue-800';
      case 'Routine Checkup': return 'bg-green-100 text-green-800';
      case 'Emergency': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointment Scheduling</h1>
          <p className="text-gray-600">Manage patient appointments and schedules</p>
        </div>
        <Button onClick={() => setShowNewAppointment(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Schedule Appointment</span>
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by patient, doctor, or appointment type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                {/* Appointment Info */}
                <div className="flex-1">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusIcon(appointment.status)}
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(appointment.type)}`}>
                          {appointment.type}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-lg font-semibold">
                        <Clock className="h-5 w-5 text-gray-400" />
                        <span>{appointment.time}</span>
                        <span className="text-gray-400">•</span>
                        <span>{appointment.duration} min</span>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Patient Info */}
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-600">Patient</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={appointment.patient.avatar} />
                              <AvatarFallback>
                                {appointment.patient.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{appointment.patient.name}</p>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Phone className="h-3 w-3" />
                                <span>{appointment.patient.phone}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Mail className="h-3 w-3" />
                                <span>{appointment.patient.email}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Doctor Info */}
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Stethoscope className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-600">Doctor</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={appointment.doctor.avatar} />
                              <AvatarFallback>
                                {appointment.doctor.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{appointment.doctor.name}</p>
                              <p className="text-sm text-gray-500">{appointment.doctor.department}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Notes */}
                      {appointment.notes && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Notes:</span> {appointment.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 lg:ml-6">
                  <Button variant="outline" size="sm" className="flex items-center space-x-2">
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center space-x-2">
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredAppointments.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedStatus !== 'all' ? 'Try adjusting your search criteria' : 'No appointments scheduled for this date'}
            </p>
            <Button onClick={() => setShowNewAppointment(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Schedule New Appointment
            </Button>
          </CardContent>
        </Card>
      )}

      {/* New Appointment Modal */}
      {showNewAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Schedule New Appointment</CardTitle>
              <CardDescription>Create a new appointment for a patient</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient">Patient</Label>
                  <select id="patient" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option>Select Patient</option>
                    <option>John Doe</option>
                    <option>Jane Smith</option>
                    <option>Mike Johnson</option>
                    <option>Sarah Wilson</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="doctor">Doctor</Label>
                  <select id="doctor" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option>Select Doctor</option>
                    <option>Dr. Sarah Johnson (Cardiology)</option>
                    <option>Dr. Emily Chen (General Medicine)</option>
                    <option>Dr. Michael Brown (Orthopedics)</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="appointment-date">Date</Label>
                  <Input id="appointment-date" type="date" />
                </div>
                <div>
                  <Label htmlFor="appointment-time">Time</Label>
                  <Input id="appointment-time" type="time" />
                </div>
                <div>
                  <Label htmlFor="appointment-type">Type</Label>
                  <select id="appointment-type" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option>Consultation</option>
                    <option>Follow-up</option>
                    <option>Routine Checkup</option>
                    <option>Emergency</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input id="duration" type="number" defaultValue="30" />
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <textarea
                  id="notes"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Additional notes or special requirements..."
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setShowNewAppointment(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowNewAppointment(false)}>
                  Schedule Appointment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AppointmentScheduling;
