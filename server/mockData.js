import bcrypt from 'bcryptjs';

// Hash password for demo user
const hashedPassword = await bcrypt.hash('password123', 10);

export const mockData = {
  users: [
    {
      id: '1',
      email: 'john.doe@example.com',
      password: hashedPassword,
      name: 'John Doe',
      phone: '+61 400 123 456',
      createdAt: '2024-01-01T00:00:00.000Z'
    }
  ],
  
  appointments: [
    {
      id: 'apt-1',
      patientId: '1',
      doctorName: 'Dr. Sarah Wilson',
      type: 'General Consultation',
      date: '2024-12-20T10:00:00.000Z',
      duration: 30,
      status: 'confirmed',
      location: 'High St Clinic - Room 2',
      telehealth: false
    },
    {
      id: 'apt-2',
      patientId: '1',
      doctorName: 'Dr. Michael Brown',
      type: 'Follow-up Consultation',
      date: '2024-12-25T14:30:00.000Z',
      duration: 20,
      status: 'scheduled',
      location: 'Telehealth',
      telehealth: true,
      teleheathLink: 'https://zoom.us/j/1234567890'
    }
  ],

  prescriptions: [
    {
      id: 'presc-1',
      patientId: '1',
      medication: 'Metformin 500mg',
      dosage: '1 tablet twice daily',
      quantity: 60,
      repeats: 5,
      prescribedDate: '2024-12-10T00:00:00.000Z',
      status: 'ready_for_pickup',
      pharmacy: 'Lighthouse Pharmacy',
      trackingNumber: 'AUS123456789'
    },
    {
      id: 'presc-2',
      patientId: '1',
      medication: 'Vitamin D3 1000IU',
      dosage: '1 capsule daily',
      quantity: 30,
      repeats: 2,
      prescribedDate: '2024-12-12T00:00:00.000Z',
      status: 'in_transit',
      pharmacy: 'Lighthouse Pharmacy',
      trackingNumber: 'AUS987654321'
    }
  ],

  actions: [
    {
      id: 'action-1',
      patientId: '1',
      type: 'payment',
      title: 'Pay Outstanding Invoice',
      description: 'Consultation fee - Dr. Wilson',
      dueDate: '2024-12-22T00:00:00.000Z',
      priority: 'high',
      completed: false
    },
    {
      id: 'action-2',
      patientId: '1',
      type: 'form',
      title: 'Complete Health Assessment',
      description: 'Annual health review form',
      dueDate: '2024-12-30T00:00:00.000Z',
      priority: 'medium',
      completed: false
    }
  ],

  messages: [
    {
      id: 'msg-1',
      patientId: '1',
      message: 'Your test results are ready. Please schedule a follow-up appointment to discuss.',
      sender: 'clinic',
      senderName: 'High St Clinic',
      timestamp: '2024-12-15T09:30:00.000Z',
      status: 'delivered'
    },
    {
      id: 'msg-2',
      patientId: '1',
      message: 'Thank you for the update. I\'ll book the appointment today.',
      sender: 'patient',
      timestamp: '2024-12-15T10:15:00.000Z',
      status: 'sent'
    },
    {
      id: 'msg-3',
      patientId: '1',
      message: 'Your prescription has been dispatched and should arrive within 2-3 business days.',
      sender: 'pharmacy',
      senderName: 'Lighthouse Pharmacy',
      timestamp: '2024-12-16T14:20:00.000Z',
      status: 'delivered'
    }
  ],

  payments: [
    {
      id: 'pay-1',
      patientId: '1',
      description: 'Consultation - Dr. Sarah Wilson',
      amount: 85.00,
      dueDate: '2024-12-22T00:00:00.000Z',
      status: 'pending',
      invoiceNumber: 'INV-2024-001'
    },
    {
      id: 'pay-2',
      patientId: '1',
      description: 'Prescription - Metformin',
      amount: 32.50,
      dueDate: '2024-12-20T00:00:00.000Z',
      status: 'paid',
      invoiceNumber: 'INV-2024-002',
      paidAt: '2024-12-18T16:45:00.000Z'
    }
  ],

  carePlans: [
    {
      id: 'cp-1',
      patientId: '1',
      title: 'Type 2 Diabetes Management Plan',
      createdDate: '2024-12-01T00:00:00.000Z',
      lastUpdated: '2024-12-10T00:00:00.000Z',
      doctor: 'Dr. Sarah Wilson',
      status: 'active',
      pdfUrl: '/care-plans/diabetes-management-john-doe.pdf'
    }
  ]
};