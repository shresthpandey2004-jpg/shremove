import { Booking, Truck, Driver, Invoice, User, DashboardStats } from '@/types'

export const dummyUsers: User[] = [
  {
    _id: '1',
    email: 'admin@shremove.com',
    name: 'Admin User',
    role: 'admin',
    phone: '+91 98765 43210',
    createdAt: new Date('2024-01-01')
  },
  {
    _id: '2',
    email: 'client1@example.com',
    name: 'Rajesh Industries',
    role: 'client',
    phone: '+91 98765 43211',
    createdAt: new Date('2024-02-01')
  },
  {
    _id: '3',
    email: 'client2@example.com',
    name: 'Mumbai Logistics',
    role: 'client',
    phone: '+91 98765 43212',
    createdAt: new Date('2024-02-15')
  }
]

export const dummyDrivers: Driver[] = [
  {
    _id: 'D001',
    name: 'Ramesh Kumar',
    phone: '+91 98765 11111',
    email: 'ramesh@shremove.com',
    licenseNumber: 'DL123456789',
    experience: 8,
    assignedTruck: 'T001',
    status: 'on-trip',
    createdAt: new Date('2024-01-15')
  },
  {
    _id: 'D002',
    name: 'Suresh Patel',
    phone: '+91 98765 22222',
    email: 'suresh@shremove.com',
    licenseNumber: 'DL987654321',
    experience: 12,
    assignedTruck: 'T002',
    status: 'available',
    createdAt: new Date('2024-01-20')
  },
  {
    _id: 'D003',
    name: 'Vikash Singh',
    phone: '+91 98765 33333',
    email: 'vikash@shremove.com',
    licenseNumber: 'DL456789123',
    experience: 5,
    status: 'available',
    createdAt: new Date('2024-02-01')
  }
]

export const dummyTrucks: Truck[] = [
  {
    _id: 'T001',
    truckNumber: 'MH-12-AB-1234',
    capacity: 25,
    type: 'FTL',
    status: 'in-transit',
    driverId: 'D001',
    driver: dummyDrivers[0],
    location: 'Mumbai to Delhi - Highway',
    createdAt: new Date('2024-01-10')
  },
  {
    _id: 'T002',
    truckNumber: 'GJ-01-CD-5678',
    capacity: 20,
    type: 'Container',
    status: 'available',
    driverId: 'D002',
    driver: dummyDrivers[1],
    location: 'Ahmedabad Depot',
    createdAt: new Date('2024-01-12')
  },
  {
    _id: 'T003',
    truckNumber: 'KA-03-EF-9012',
    capacity: 30,
    type: 'Industrial',
    status: 'available',
    location: 'Bangalore Depot',
    createdAt: new Date('2024-01-15')
  },
  {
    _id: 'T004',
    truckNumber: 'TN-09-GH-3456',
    capacity: 18,
    type: 'FTL',
    status: 'maintenance',
    location: 'Chennai Service Center',
    createdAt: new Date('2024-01-18')
  }
]

export const dummyBookings: Booking[] = [
  {
    _id: 'B001',
    bookingId: 'BK12345678',
    clientId: '2',
    client: dummyUsers[1],
    fromLocation: 'Mumbai, Maharashtra',
    toLocation: 'Delhi, NCR',
    truckType: 'FTL',
    goodsWeight: 20000,
    goodsDescription: 'Industrial Equipment',
    pickupDate: new Date('2024-12-20'),
    status: 'in-transit',
    assignedTruck: 'T001',
    assignedDriver: 'D001',
    truck: dummyTrucks[0],
    driver: dummyDrivers[0],
    price: 85000,
    distance: 1400,
    estimatedDelivery: new Date('2024-12-22'),
    createdAt: new Date('2024-12-18'),
    updatedAt: new Date('2024-12-19')
  },
  {
    _id: 'B002',
    bookingId: 'BK12345679',
    clientId: '3',
    client: dummyUsers[2],
    fromLocation: 'Pune, Maharashtra',
    toLocation: 'Bangalore, Karnataka',
    truckType: 'Container',
    goodsWeight: 15000,
    goodsDescription: 'Electronics Goods',
    pickupDate: new Date('2024-12-21'),
    status: 'assigned',
    assignedTruck: 'T002',
    assignedDriver: 'D002',
    truck: dummyTrucks[1],
    driver: dummyDrivers[1],
    price: 45000,
    distance: 850,
    estimatedDelivery: new Date('2024-12-22'),
    createdAt: new Date('2024-12-19'),
    updatedAt: new Date('2024-12-19')
  },
  {
    _id: 'B003',
    bookingId: 'BK12345680',
    clientId: '2',
    client: dummyUsers[1],
    fromLocation: 'Chennai, Tamil Nadu',
    toLocation: 'Hyderabad, Telangana',
    truckType: 'FTL',
    goodsWeight: 22000,
    goodsDescription: 'Textile Materials',
    pickupDate: new Date('2024-12-23'),
    status: 'pending',
    price: 38000,
    distance: 630,
    createdAt: new Date('2024-12-19'),
    updatedAt: new Date('2024-12-19')
  }
]

export const dummyInvoices: Invoice[] = [
  {
    _id: 'I001',
    invoiceId: 'INV12345678',
    bookingId: 'B001',
    booking: dummyBookings[0],
    clientId: '2',
    client: dummyUsers[1],
    amount: 85000,
    tax: 15300,
    totalAmount: 100300,
    status: 'pending',
    dueDate: new Date('2024-12-25'),
    createdAt: new Date('2024-12-19')
  },
  {
    _id: 'I002',
    invoiceId: 'INV12345679',
    bookingId: 'B002',
    booking: dummyBookings[1],
    clientId: '3',
    client: dummyUsers[2],
    amount: 45000,
    tax: 8100,
    totalAmount: 53100,
    status: 'paid',
    dueDate: new Date('2024-12-23'),
    paidDate: new Date('2024-12-20'),
    createdAt: new Date('2024-12-19')
  }
]

export const dashboardStats: DashboardStats = {
  totalTrucks: 4,
  activeTrips: 2,
  monthlyRevenue: 485000,
  pendingPayments: 100300,
  availableTrucks: 2,
  totalBookings: 3
}

export const monthlyRevenueData = [
  { month: 'Jan', revenue: 320000 },
  { month: 'Feb', revenue: 280000 },
  { month: 'Mar', revenue: 450000 },
  { month: 'Apr', revenue: 380000 },
  { month: 'May', revenue: 520000 },
  { month: 'Jun', revenue: 485000 },
]

export const truckUtilizationData = [
  { name: 'In Transit', value: 2, color: '#3b82f6' },
  { name: 'Available', value: 2, color: '#10b981' },
  { name: 'Maintenance', value: 1, color: '#f59e0b' },
]