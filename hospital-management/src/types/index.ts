export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'lab_technician';
  department?: string;
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory: string[];
  allergies: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  type: 'consultation' | 'follow_up' | 'emergency' | 'routine_checkup';
  notes?: string;
  diagnosis?: string;
  prescription?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId?: string;
  date: string;
  type: 'consultation' | 'lab_result' | 'prescription' | 'diagnosis' | 'treatment';
  title: string;
  content: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface LabTest {
  id: string;
  patientId: string;
  doctorId: string;
  technicianId: string;
  appointmentId?: string;
  testName: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  results?: string;
  notes?: string;
  dateOrdered: string;
  dateCompleted?: string;
  createdAt: string;
  updatedAt: string;
}
