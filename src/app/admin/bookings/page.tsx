'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Truck,
  MapPin,
  Calendar,
  Package,
  User,
  Phone,
  Mail,
  DollarSign
} from 'lucide-react'
import { dummyBookings, dummyTrucks, dummyDrivers } from '@/lib/dummy-data'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Booking } from '@/types'

export default function BookingsPage() {
  const [bookings, setBookings] = useState(dummyBookings)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [showAssignModal, setShowAssignModal] = useState(false)

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.fromLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.toLocation.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'in-transit': return 'bg-green-100 text-green-800 border-green-200'
      case 'delivered': return 'bg-gray-100 text-gray-800 border-gray-200'
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const handleAssignTruck = (bookingId: string, truckId: string, driverId: string) => {
    setBookings(prev => prev.map(booking => 
      booking._id === bookingId 
        ? { 
            ...booking, 
            status: 'assigned' as const,
            assignedTruck: truckId,
            assignedDriver: driverId,
            truck: dummyTrucks.find(t => t._id === truckId),
            driver: dummyDrivers.find(d => d._id === driverId)
          }
        : booking
    ))
    setShowAssignModal(false)
    setSelectedBooking(null)
  }

  const updateBookingStatus = (bookingId: string, newStatus: Booking['status']) => {
    setBookings(prev => prev.map(booking => 
      booking._id === bookingId 
        ? { ...booking, status: newStatus }
        : booking
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Booking Management</h1>
          <p className="text-gray-600">Manage and track all transportation bookings</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Package className="mr-2 h-4 w-4" />
          New Booking
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by booking ID, location..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="assigned">Assigned</option>
                <option value="in-transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bookings List */}
      <div className="grid gap-4">
        {filteredBookings.map((booking) => (
          <Card key={booking._id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-lg">{booking.bookingId}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg text-green-600">
                        {formatCurrency(booking.price || 0)}
                      </p>
                      <p className="text-xs text-gray-500">Estimated Price</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium">Route</p>
                        <p className="text-gray-600">{booking.fromLocation} → {booking.toLocation}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Truck className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium">Truck Type</p>
                        <p className="text-gray-600">{booking.truckType}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium">Weight</p>
                        <p className="text-gray-600">{booking.goodsWeight} kg</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="font-medium">Pickup Date</p>
                        <p className="text-gray-600">{formatDate(booking.pickupDate)}</p>
                      </div>
                    </div>
                  </div>

                  {booking.assignedTruck && booking.truck && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="font-medium text-blue-900">Assigned Truck</p>
                            <p className="text-sm text-blue-700">{booking.truck.truckNumber}</p>
                          </div>
                          {booking.driver && (
                            <div>
                              <p className="font-medium text-blue-900">Driver</p>
                              <p className="text-sm text-blue-700">{booking.driver.name}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col space-y-2 lg:w-48">
                  {booking.status === 'pending' && (
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        setSelectedBooking(booking)
                        setShowAssignModal(true)
                      }}
                    >
                      <Truck className="mr-2 h-4 w-4" />
                      Assign Truck
                    </Button>
                  )}
                  
                  {booking.status === 'assigned' && (
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => updateBookingStatus(booking._id, 'in-transit')}
                    >
                      Start Trip
                    </Button>
                  )}

                  {booking.status === 'in-transit' && (
                    <Button
                      size="sm"
                      className="bg-gray-600 hover:bg-gray-700"
                      onClick={() => updateBookingStatus(booking._id, 'delivered')}
                    >
                      Mark Delivered
                    </Button>
                  )}

                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Assign Truck Modal */}
      {showAssignModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <CardHeader>
              <CardTitle>Assign Truck & Driver</CardTitle>
              <CardDescription>
                Booking: {selectedBooking.bookingId} - {selectedBooking.fromLocation} → {selectedBooking.toLocation}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-medium">Available Trucks</Label>
                <div className="grid gap-3 mt-2">
                  {dummyTrucks.filter(truck => truck.status === 'available').map((truck) => (
                    <div
                      key={truck._id}
                      className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        const availableDriver = dummyDrivers.find(d => d.status === 'available')
                        if (availableDriver) {
                          handleAssignTruck(selectedBooking._id, truck._id, availableDriver._id)
                        }
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{truck.truckNumber}</p>
                          <p className="text-sm text-gray-600">
                            {truck.type} - {truck.capacity} tons capacity
                          </p>
                          <p className="text-xs text-gray-500">{truck.location}</p>
                        </div>
                        <div className="text-right">
                          {truck.driver && (
                            <div>
                              <p className="text-sm font-medium">{truck.driver.name}</p>
                              <p className="text-xs text-gray-500">{truck.driver.phone}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAssignModal(false)
                    setSelectedBooking(null)
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}