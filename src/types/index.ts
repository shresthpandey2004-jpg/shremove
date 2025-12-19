export interface User {
  _id: string
  email: string
  name: string
  role: 'admin' | 'client' | 'driver'
  phone?: string
  createdAt: Date
}

export interface Truck {
  _id: string
  truckNumber: string
  capacity: number
  type: 'FTL' | 'Container' | 'Industrial'
  status: 'available' | 'in-transit' | 'maintenance'
  driverId?: string
  driver?: Driver
  location?: string
  createdAt: Date
}

export interface Driver {
  _id: string
  name: string
  phone: string
  email: string
  licenseNumber: string
  experience: number
  assignedTruck?: string
  status: 'available' | 'on-trip' | 'off-duty'
  createdAt: Date
}

export interface Booking {
  _id: string
  bookingId: string
  clientId: string
  client?: User
  fromLocation: string
  toLocation: string
  truckType: 'FTL' | 'Container' | 'Industrial'
  goodsWeight: number
  goodsDescription?: string
  pickupDate: Date
  status: 'pending' | 'assigned' | 'in-transit' | 'delivered' | 'cancelled'
  assignedTruck?: string
  assignedDriver?: string
  truck?: Truck
  driver?: Driver
  price?: number
  distance?: number
  estimatedDelivery?: Date
  actualDelivery?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Invoice {
  _id: string
  invoiceId: string
  bookingId: string
  booking?: Booking
  clientId: string
  client?: User
  amount: number
  tax: number
  totalAmount: number
  status: 'pending' | 'paid' | 'overdue'
  dueDate: Date
  paidDate?: Date
  createdAt: Date
}

export interface DashboardStats {
  totalTrucks: number
  activeTrips: number
  monthlyRevenue: number
  pendingPayments: number
  availableTrucks: number
  totalBookings: number
}

export interface Location {
  lat: number
  lng: number
  address: string
}