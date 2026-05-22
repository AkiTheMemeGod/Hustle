import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Client from './models/Client.js';
import Project from './models/Project.js';
import ColdCall from './models/ColdCall.js';
import Income from './models/Income.js';

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Client.deleteMany({}),
    Project.deleteMany({}),
    ColdCall.deleteMany({}),
    Income.deleteMany({}),
  ]);

  const admin = await User.create({
    email: 'admin@freelanceos.com',
    password: 'admin123',
  });
  console.log('Admin user:', admin.email);

  const clients = await Client.insertMany([
    {
      name: 'Rajesh Kumar',
      businessName: 'Kumar Plumbing Services',
      email: 'rajesh@kumarplumbing.in',
      phone: '+91 98765 43210',
      whatsapp: '+91 98765 43210',
      location: 'Pune, Maharashtra',
      country: 'India',
      currency: 'INR',
      source: 'Walk-in',
      status: 'Active Client',
      followUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      noteLog: [{ text: 'Met at local business fair. Interested in starter website.', createdAt: new Date() }],
    },
    {
      name: 'Priya Sharma',
      businessName: 'Glow Salon & Spa',
      email: 'priya@glowsalon.com',
      phone: '+91 91234 56789',
      location: 'Bangalore',
      country: 'India',
      currency: 'INR',
      source: 'WhatsApp',
      status: 'Prospect',
      followUpDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    },
    {
      name: 'Mike Johnson',
      businessName: 'Johnson Auto Repair',
      email: 'mike@johnsonauto.com',
      phone: '+1 555-0123',
      location: 'Austin, TX',
      country: 'USA',
      currency: 'USD',
      source: 'Cold Call',
      status: 'Active Client',
    },
  ]);
  console.log(`Created ${clients.length} clients`);

  const projects = await Project.insertMany([
    {
      client: clients[0]._id,
      title: 'Kumar Plumbing — Starter Website',
      description: '5-page WordPress site with contact form and service pages',
      type: 'Starter Website',
      status: 'In Progress',
      currency: 'INR',
      agreedPrice: 25000,
      depositPaid: true,
      depositAmount: 12500,
      finalPaymentReceived: false,
      startDate: new Date('2025-04-01'),
      deadline: new Date('2025-05-15'),
      techStack: ['WordPress', 'Elementor', 'Hostinger'],
      deliverables: [
        { item: 'Homepage design', done: true },
        { item: 'Services pages', done: true },
        { item: 'Contact form', done: false },
        { item: 'Mobile optimization', done: false },
      ],
    },
    {
      client: clients[1]._id,
      title: 'Glow Salon — SEO Landing Page',
      description: 'Single landing page for Google Ads campaign',
      type: 'SEO Landing Page',
      status: 'Not Started',
      currency: 'INR',
      agreedPrice: 15000,
      depositPaid: false,
      deadline: new Date('2025-06-01'),
      techStack: ['WordPress', 'Elementor'],
      deliverables: [
        { item: 'Landing page wireframe', done: false },
        { item: 'Copy & images', done: false },
      ],
    },
    {
      client: clients[2]._id,
      title: 'Johnson Auto — Business Website Redesign',
      description: 'Modern redesign with booking integration',
      type: 'Redesign',
      status: 'In Review',
      currency: 'USD',
      agreedPrice: 1200,
      depositPaid: true,
      depositAmount: 600,
      finalPaymentReceived: false,
      startDate: new Date('2025-03-10'),
      deadline: new Date('2025-05-01'),
      completedDate: null,
      techStack: ['WordPress', 'Elementor', 'Calendly'],
      deliverables: [
        { item: 'Homepage', done: true },
        { item: 'Services', done: true },
        { item: 'Booking page', done: true },
        { item: 'Final QA', done: false },
      ],
    },
  ]);
  console.log(`Created ${projects.length} projects`);

  const coldCalls = await ColdCall.insertMany([
    {
      businessName: 'Sunrise Dental Clinic',
      contactName: 'Dr. Anil',
      phone: '+91 99887 76655',
      country: 'India',
      niche: 'Dental',
      city: 'Mumbai',
      callDate: new Date('2025-05-10'),
      outcome: 'Callback Requested',
      followUpDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      notes: 'Asked to WhatsApp portfolio link',
    },
    {
      businessName: 'Texas BBQ House',
      contactName: 'Sarah',
      phone: '+1 555-7890',
      country: 'USA',
      niche: 'Restaurant',
      city: 'Dallas, TX',
      callDate: new Date('2025-05-12'),
      outcome: 'Interested',
      notes: 'Wants menu website, budget ~$800',
    },
    {
      businessName: 'FitLife Gym',
      contactName: 'Vikram',
      phone: '+91 98700 11223',
      country: 'India',
      niche: 'Gym',
      city: 'Chennai',
      callDate: new Date('2025-05-08'),
      outcome: 'No Answer',
    },
    {
      businessName: 'Bloom Florist',
      contactName: 'Emily',
      phone: '+1 555-3344',
      country: 'USA',
      niche: 'Florist',
      city: 'Portland, OR',
      callDate: new Date('2025-05-01'),
      outcome: 'Not Interested',
      notes: 'Already has a website',
    },
    {
      businessName: 'QuickFix Electric',
      contactName: 'Tom',
      phone: '+1 555-9988',
      country: 'USA',
      niche: 'Electrician',
      city: 'Phoenix, AZ',
      callDate: new Date('2025-04-28'),
      outcome: 'Converted to Client',
      linkedClient: clients[2]._id,
    },
  ]);
  console.log(`Created ${coldCalls.length} cold calls`);

  const incomes = await Income.insertMany([
    {
      project: projects[0]._id,
      client: clients[0]._id,
      description: 'Kumar Plumbing — 50% deposit',
      amount: 12500,
      currency: 'INR',
      type: 'Deposit',
      receivedDate: new Date('2025-04-05'),
      paymentMethod: 'UPI',
    },
    {
      project: projects[2]._id,
      client: clients[2]._id,
      description: 'Johnson Auto — deposit',
      amount: 600,
      currency: 'USD',
      type: 'Deposit',
      receivedDate: new Date('2025-03-12'),
      paymentMethod: 'Wise',
    },
    {
      client: clients[0]._id,
      description: 'Extra page add-on',
      amount: 3000,
      currency: 'INR',
      type: 'Other',
      receivedDate: new Date('2025-04-20'),
      paymentMethod: 'Razorpay',
    },
    {
      project: projects[2]._id,
      client: clients[2]._id,
      description: 'Johnson Auto — partial payment',
      amount: 300,
      currency: 'USD',
      type: 'Other',
      receivedDate: new Date('2025-04-15'),
      paymentMethod: 'Stripe',
    },
    {
      client: clients[1]._id,
      description: 'Glow Salon — consultation fee',
      amount: 2000,
      currency: 'INR',
      type: 'Other',
      receivedDate: new Date('2025-05-01'),
      paymentMethod: 'Cash',
    },
  ]);
  console.log(`Created ${incomes.length} income entries`);

  console.log('\nSeed complete! Login: admin@freelanceos.com / admin123');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
