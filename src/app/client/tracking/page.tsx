'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  MapPin, 
  Truck, 
  Clock, 
  CheckCircle,
  Package,
  User,
  Phone,
  Navigation,
  AlertCircle
} from 'lucide-react'
import { dummyBookings } from '@/lib/dummy-data'
import { formatDate } from '@/lib/utils'

export default function TrackingPage() {
  const [trackingId, setTrackingId] = useState('')
  const [selectedBooking, setSelectedBooking] = useState(dummyBookings[0]) // Default to first booking for demo

  const trackingSteps = [
    { 
      status: 'pending', 
      title: 'Booking Confirmed', 
      description: 'Your booking request has been received',
      completed: true,
      timestamp: '2024-12-18 10:30 AM'
    },
    { 
      status: 'assigned', 
      title: 'Truck Assigned', 
      description: 'Truck and driver have been assigned to your shipment',
      completed: true,
      timestamp: '2024-12-18 02:15 PM'
    },
    { 
      status: 'in-transit', 
      title: 'Pickup Completed', 
      description: 'Goods have been picked up and are in transit',
      completed: selectedBooking.status === 'in-transit' || selectedBooking.status === 'delivered',
      timestamp: selectedBooking.status === 'in-transit' ? '2024-12-19 08:00 AM' : undefined
    },
    { 
      status: 'delivered', 
      title: 'Delivered', 
      description: 'Goods have been successfully delivered',
      completed: selectedBooking.status === 'delivered',
      timestamp: selectedBooking.status === 'delivered' ? '2024-12-20 03:30 PM' : undefined
    }
  ]

  const currentLocation = {
    lat: 19.0760,
    lng: 72.8777,
    address: 'Highway NH-48, Near Vapi, Gujarat'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Track Shipment</h1>
        <p className="text-gray-600">Monitor your shipment's real-time location and status</p>
      </div>

      {/* Tracking Input */}
      <Card>
        <CardHeader>
          <CardTitle>Enter Tracking Details</CardTitle>
          <CardDescription>
            Enter your booking ID to track your shipment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input
              placeholder="Enter Booking ID (e.g., BK12345678)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="flex-1"
            />
            <Button className="bg-blue-600 hover:bg-blue-700">
              Track Shipment
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Shipment Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="mr-2 h-5 w-5" />
            Shipment Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-600">Booking ID</p>
              <p className="text-lg font-semibold">{selectedBooking.bookingId}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Route</p>
              <p className="text-lg font-semibold">
                {selectedBooking.fromLocation} → {selectedBooking.toLocation}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Truck Number</p>
              <p className="text-lg font-semibold">
                {selectedBooking.truck?.truckNumber || 'Not assigned'}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Est. Delivery</p>
              <p className="text-lg font-semibold">
                {selectedBooking.estimatedDelivery ? formatDate(selectedBooking.estimatedDelivery) : 'TBD'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="mr-2 h-5 w-5 text-green-600" />
              Live Location
            </CardTitle>
            <CardDescription>
              Real-time truck location and route information
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedBooking.status === 'in-transit' ? (
              <div className="space-y-4">
                {/* Mock Map */}
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                    <p className="text-gray-600 font-medium">Live Map View</p>
                    <p className="text-sm text-gray-500">Google Maps integration would show here</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-600 w-3 h-3 rounded-full animate-pulse"></div>
                    <div>
                      <p className="font-medium text-green-900">Currently at:</p>
                      <p className="text-sm text-green-700">{currentLocation.address}</p>
                      <p className="text-xs text-green-600 mt-1">
                        Last updated: 5 minutes ago
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Navigation className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900">Distance Covered</p>
                        <p className="text-blue-700">850 km / 1400 km</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-purple-600" />
                      <div>
                        <p className="font-medium text-purple-900">ETA</p>
                        <p className="text-purple-700">Tomorrow 3:30 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Live tracking not available</p>
                <p className="text-sm text-gray-500">
                  Tracking will be available once the shipment is in transit
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Driver Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="mr-2 h-5 w-5" />
              Driver Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedBooking.driver ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {selectedBooking.driver.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{selectedBooking.driver.name}</p>
                    <p className="text-sm text-gray-600">
                      {selectedBooking.driver.experience} years experience
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium">Phone Number</p>
                      <p className="text-gray-600">{selectedBooking.driver.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Truck className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium">License Number</p>
                      <p className="text-gray-600">{selectedBooking.driver.licenseNumber}</p>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Driver
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Driver not assigned yet</p>
                <p className="text-sm text-gray-500">
                  Driver details will be available once truck is assigned
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tracking Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Shipment Timeline
          </CardTitle>
          <CardDescription>
            Track the progress of your shipment from booking to delivery
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {trackingSteps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-medium ${
                      step.completed ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </p>
                    {step.timestamp && (
                      <p className="text-xs text-gray-500">{step.timestamp}</p>
                    )}
                  </div>
                  <p className={`text-sm ${
                    step.completed ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}