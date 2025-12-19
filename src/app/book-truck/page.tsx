'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Navbar from '@/components/landing/navbar'
import { 
  Truck, 
  MapPin, 
  Calendar, 
  Package, 
  ArrowLeft,
  CheckCircle,
  Calculator
} from 'lucide-react'
import { generateBookingId, formatCurrency } from '@/lib/utils'

export default function BookTruckPage() {
  const [formData, setFormData] = useState({
    fromLocation: '',
    toLocation: '',
    truckType: 'FTL' as 'FTL' | 'Container' | 'Industrial',
    goodsWeight: '',
    goodsDescription: '',
    pickupDate: '',
    contactName: '',
    contactPhone: '',
    contactEmail: ''
  })

  const [step, setStep] = useState(1)
  const [estimatedPrice, setEstimatedPrice] = useState(0)
  const [bookingId, setBookingId] = useState('')

  const truckTypes = [
    {
      type: 'FTL' as const,
      name: 'Full Truck Load',
      capacity: '25-30 tons',
      description: 'Dedicated truck for large shipments',
      basePrice: 3000
    },
    {
      type: 'Container' as const,
      name: 'Container Transport',
      capacity: '20-25 tons',
      description: 'Secure container transportation',
      basePrice: 2500
    },
    {
      type: 'Industrial' as const,
      name: 'Industrial Goods',
      capacity: '30+ tons',
      description: 'Heavy machinery and equipment',
      basePrice: 4000
    }
  ]

  const calculatePrice = () => {
    const selectedTruck = truckTypes.find(t => t.type === formData.truckType)
    const basePrice = selectedTruck?.basePrice || 3000
    const weightMultiplier = Math.max(1, parseInt(formData.goodsWeight) / 1000)
    const distanceMultiplier = 1.5 // Simulated distance factor
    
    return Math.round(basePrice * weightMultiplier * distanceMultiplier)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step === 1) {
      const price = calculatePrice()
      setEstimatedPrice(price)
      setStep(2)
    } else if (step === 2) {
      const id = generateBookingId()
      setBookingId(id)
      setStep(3)
    }
  }

  const handleSubmit = () => {
    // In a real app, this would submit to an API
    console.log('Booking submitted:', { ...formData, estimatedPrice, bookingId })
    alert('Booking request submitted successfully! You will receive a confirmation email shortly.')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Book a Truck</h1>
          <p className="text-gray-600 mt-2">Get your goods transported safely and efficiently</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              1
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              2
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              3
            </div>
          </div>
        </div>

        {/* Step 1: Shipment Details */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="h-5 w-5 mr-2" />
                Shipment Details
              </CardTitle>
              <CardDescription>
                Provide information about your shipment and transportation needs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fromLocation">From Location *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="fromLocation"
                      placeholder="Enter pickup location"
                      className="pl-10"
                      value={formData.fromLocation}
                      onChange={(e) => handleInputChange('fromLocation', e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="toLocation">To Location *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="toLocation"
                      placeholder="Enter delivery location"
                      className="pl-10"
                      value={formData.toLocation}
                      onChange={(e) => handleInputChange('toLocation', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Select Truck Type *</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {truckTypes.map((truck) => (
                    <div
                      key={truck.type}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.truckType === truck.type
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleInputChange('truckType', truck.type)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Truck className="h-6 w-6 text-blue-600" />
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          formData.truckType === truck.type
                            ? 'border-blue-600 bg-blue-600'
                            : 'border-gray-300'
                        }`} />
                      </div>
                      <h3 className="font-semibold text-gray-900">{truck.name}</h3>
                      <p className="text-sm text-gray-600 mb-1">{truck.capacity}</p>
                      <p className="text-xs text-gray-500">{truck.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="goodsWeight">Goods Weight (kg) *</Label>
                  <Input
                    id="goodsWeight"
                    type="number"
                    placeholder="Enter weight in kg"
                    value={formData.goodsWeight}
                    onChange={(e) => handleInputChange('goodsWeight', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="pickupDate">Pickup Date *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="pickupDate"
                      type="date"
                      className="pl-10"
                      value={formData.pickupDate}
                      onChange={(e) => handleInputChange('pickupDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goodsDescription">Goods Description</Label>
                <Input
                  id="goodsDescription"
                  placeholder="Brief description of goods (optional)"
                  value={formData.goodsDescription}
                  onChange={(e) => handleInputChange('goodsDescription', e.target.value)}
                />
              </div>

              <Button 
                onClick={handleNext}
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!formData.fromLocation || !formData.toLocation || !formData.goodsWeight || !formData.pickupDate}
              >
                Get Price Estimate
                <Calculator className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Contact Details & Pricing */}
        {step === 2 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-green-600">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Price Estimate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-medium text-gray-900">Estimated Price:</span>
                    <span className="text-2xl font-bold text-green-600">
                      {formatCurrency(estimatedPrice)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>• Route: {formData.fromLocation} → {formData.toLocation}</p>
                    <p>• Truck Type: {truckTypes.find(t => t.type === formData.truckType)?.name}</p>
                    <p>• Weight: {formData.goodsWeight} kg</p>
                    <p>• Pickup Date: {new Date(formData.pickupDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  Provide your contact details for booking confirmation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contactName">Full Name *</Label>
                  <Input
                    id="contactName"
                    placeholder="Enter your full name"
                    value={formData.contactName}
                    onChange={(e) => handleInputChange('contactName', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Phone Number *</Label>
                  <Input
                    id="contactPhone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.contactPhone}
                    onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Email Address *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.contactEmail}
                    onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                    required
                  />
                </div>

                <div className="flex space-x-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setStep(1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={handleNext}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    disabled={!formData.contactName || !formData.contactPhone || !formData.contactEmail}
                  >
                    Confirm Booking
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-600">Booking Confirmed!</CardTitle>
              <CardDescription>
                Your truck booking request has been submitted successfully
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking ID:</span>
                    <span className="font-medium">{bookingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route:</span>
                    <span className="font-medium">{formData.fromLocation} → {formData.toLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Truck Type:</span>
                    <span className="font-medium">{truckTypes.find(t => t.type === formData.truckType)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pickup Date:</span>
                    <span className="font-medium">{new Date(formData.pickupDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Price:</span>
                    <span className="font-medium text-green-600">{formatCurrency(estimatedPrice)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Our team will review your booking within 2 hours</li>
                  <li>• You'll receive a confirmation email with truck and driver details</li>
                  <li>• Track your shipment in real-time once pickup begins</li>
                  <li>• Digital invoice will be sent upon delivery completion</li>
                </ul>
              </div>

              <div className="flex space-x-4">
                <Link href="/" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Back to Home
                  </Button>
                </Link>
                <Link href="/auth/login" className="flex-1">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Track Your Booking
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}