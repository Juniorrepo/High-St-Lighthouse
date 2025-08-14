import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { mockData } from './mockData.js';

const app = express();
const PORT = 3001;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication - replace with real user validation
  const user = mockData.users.find(u => u.email === email);
  
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone
    }
  });
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name, phone } = req.body;
  
  // Check if user exists
  const existingUser = mockData.users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Create new user
  const newUser = {
    id: Date.now().toString(),
    email,
    password: hashedPassword,
    name,
    phone,
    createdAt: new Date().toISOString()
  };

  mockData.users.push(newUser);

  const token = jwt.sign(
    { userId: newUser.id, email: newUser.email },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.status(201).json({
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      phone: newUser.phone
    }
  });
});

// Protected routes
app.get('/api/dashboard', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  
  res.json({
    appointments: mockData.appointments.filter(apt => apt.patientId === userId),
    prescriptions: mockData.prescriptions.filter(presc => presc.patientId === userId),
    actions: mockData.actions.filter(action => action.patientId === userId),
    messages: mockData.messages.filter(msg => msg.patientId === userId).slice(0, 3)
  });
});

app.get('/api/appointments', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const appointments = mockData.appointments.filter(apt => apt.patientId === userId);
  res.json(appointments);
});

app.get('/api/prescriptions', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const prescriptions = mockData.prescriptions.filter(presc => presc.patientId === userId);
  res.json(prescriptions);
});

app.get('/api/messages', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const messages = mockData.messages.filter(msg => msg.patientId === userId);
  res.json(messages);
});

app.post('/api/messages', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const { message } = req.body;
  
  const newMessage = {
    id: Date.now().toString(),
    patientId: userId,
    message,
    sender: 'patient',
    timestamp: new Date().toISOString(),
    status: 'sent'
  };

  mockData.messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.get('/api/payments', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const payments = mockData.payments.filter(payment => payment.patientId === userId);
  res.json(payments);
});

app.post('/api/payments/:id/pay', authenticateToken, (req, res) => {
  const paymentId = req.params.id;
  const userId = req.user.userId;
  
  const payment = mockData.payments.find(p => p.id === paymentId && p.patientId === userId);
  
  if (!payment) {
    return res.status(404).json({ message: 'Payment not found' });
  }

  payment.status = 'paid';
  payment.paidAt = new Date().toISOString();
  
  res.json(payment);
});

app.get('/api/care-plans', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const carePlans = mockData.carePlans.filter(plan => plan.patientId === userId);
  res.json(carePlans);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});