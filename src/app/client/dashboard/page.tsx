'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle,
  TrendingUp,
  FileText,
  Plus,
  Truck,
  DollarSign
} from 'lucide-react'
import { dummyBookings, dummyInvoices } from '@/lib/dummy-data'
import { formatCurrency, formatDate } from '@/lib/utils'

export default function ClientDashboard() {
  // Filter bookings for current client (demo data)
  const clientBookings = dummyBookings.filter(booking => booking.clientId === '2')
  const clientInvoices = dummyInvoices.filter(invoice => invoice.clientId === '2')
  
  const stats = {
    totalBookings: clientBookings.length,
    activeTrips: clientBookings.filter(b => b.status === 'in-transit').length,
    completedTrips: clientBookings.filter(b => b.status === 'delivered').length,
    totalSpent: clientInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'in-transit': return 'bg-green-100 text-green-800 border-green-200'
      case 'delivered': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Track your shipments and manage bookings.</p>
        </div>
        <Link href="/book-truck">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            New Booking
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBookings}</div>
            <p className="text-xs text-muted-foreground">
              All time bookings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Trips</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeTrips}</div>
            <p className="text-xs text-muted-foreground">
              Currently in transit
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Trips</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedTrips}</div>
            <p className="text-xs text-muted-foreground">
              Successfully delivered
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.totalSpent)}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Active Shipments */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Active Shipments</CardTitle>
              <CardDescription>Track your ongoing deliveries</CardDescription>
            </div>
            <Link href="/client/tracking">
              <Button variant="outline">
                <MapPin className="mr-2 h-4 w-4" />
                Track All
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {clientBookings.filter(b => ['assigned', 'in-transit'].includes(b.status)).length > 0 ? (
            <div className="space-y-4">
              {clientBookings
                .filter(b => ['assigned', 'in-transit'].includes(b.status))
                .map((booking) => (
                  <div key={booking._id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-semibold">{booking.bookingId}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">
                          {formatCurrency(booking.price || 0)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">Route</p>
                          <p className="text-gray-600">{booking.fromLocation} → {booking.toLocation}</p>
                        </div>
                      </div>
                      
                      {booking.truck && (
                        <div className="flex items-center space-x-2">
                          <Truck className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="font-medium">Truck</p>
                            <p className="text-gray-600">{booking.truck.truckNumber}</p>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">Est. Delivery</p>
                          <p className="text-gray-600">
                            {booking.estimatedDelivery ? formatDate(booking.estimatedDelivery) : 'TBD'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No active shipments at the moment</p>
              <Link href="/book-truck">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Book Your First Truck
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>Your latest transportation requests</CardDescription>
              </div>
              <Link href="/client/bookings">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clientBookings.slice(0, 3).map((booking) => (
                <div key={booking._id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      booking.status === 'pending' ? 'bg-yellow-500' :
                      booking.status === 'assigned' ? 'bg-blue-500' :
                      booking.status === 'in-transit' ? 'bg-green-500' :
                      'bg-gray-500'
                    }`} />
                    <div>
                      <p className="font-medium text-sm">{booking.bookingId}</p>
                      <p className="text-xs text-gray-600">
                        {booking.fromLocation} → {booking.toLocation}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">{formatCurrency(booking.price || 0)}</p>
                    <p className="text-xs text-gray-600 capitalize">{booking.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>Your billing and payment history</CardDescription>
              </div>
              <Link href="/client/invoices">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clientInvoices.slice(0, 3).map((invoice) => (
                <div key={invoice._id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="font-medium text-sm">{invoice.invoiceId}</p>
                      <p className="text-xs text-gray-600">
                        Due: {formatDate(invoice.dueDate)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">{formatCurrency(invoice.totalAmount)}</p>
                    <p className={`text-xs font-medium ${
                      invoice.status === 'paid' ? 'text-green-600' :
                      invoice.status === 'overdue' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/book-truck">
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center w-full">
                <Plus className="h-6 w-6 mb-2" />
                <span className="text-sm">New Booking</span>
              </Button>
            </Link>
            <Link href="/client/tracking">
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center w-full">
                <MapPin className="h-6 w-6 mb-2" />
                <span className="text-sm">Track Shipment</span>
              </Button>
            </Link>
            <Link href="/client/invoices">
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center w-full">
                <FileText className="h-6 w-6 mb-2" />
                <span className="text-sm">View Invoices</span>
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center w-full">
                <TrendingUp className="h-6 w-6 mb-2" />
                <span className="text-sm">Get Support</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}