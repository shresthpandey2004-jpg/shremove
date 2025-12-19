'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Search, 
  Plus, 
  Edit, 
  MapPin,
  Truck,
  User,
  Settings,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { dummyTrucks } from '@/lib/dummy-data'
import { Truck as TruckType } from '@/types'

export default function FleetPage() {
  const [trucks, setTrucks] = useState(dummyTrucks)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newTruck, setNewTruck] = useState({
    truckNumber: '',
    capacity: '',
    type: 'FTL' as TruckType['type'],
    location: ''
  })

  const filteredTrucks = trucks.filter(truck => {
    const matchesSearch = truck.truckNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         truck.location?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || truck.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800 border-green-200'
      case 'in-transit': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="h-4 w-4" />
      case 'in-transit': return <Truck className="h-4 w-4" />
      case 'maintenance': return <AlertTriangle className="h-4 w-4" />
      default: return <Settings className="h-4 w-4" />
    }
  }

  const handleAddTruck = () => {
    const truck: TruckType = {
      _id: `T${String(trucks.length + 1).padStart(3, '0')}`,
      truckNumber: newTruck.truckNumber,
      capacity: parseInt(newTruck.capacity),
      type: newTruck.type,
      status: 'available',
      location: newTruck.location,
      createdAt: new Date()
    }
    
    setTrucks(prev => [...prev, truck])
    setNewTruck({ truckNumber: '', capacity: '', type: 'FTL', location: '' })
    setShowAddModal(false)
  }

  const updateTruckStatus = (truckId: string, newStatus: TruckType['status']) => {
    setTrucks(prev => prev.map(truck => 
      truck._id === truckId 
        ? { ...truck, status: newStatus }
        : truck
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Fleet Management</h1>
          <p className="text-gray-600">Manage your truck fleet and monitor vehicle status</p>
        </div>
        <Button 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowAddModal(true)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Truck
        </Button>
      </div>

      {/* Fleet Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Trucks</p>
                <p className="text-2xl font-bold">{trucks.length}</p>
              </div>
              <Truck className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-2xl font-bold text-green-600">
                  {trucks.filter(t => t.status === 'available').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Transit</p>
                <p className="text-2xl font-bold text-blue-600">
                  {trucks.filter(t => t.status === 'in-transit').length}
                </p>
              </div>
              <MapPin className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Maintenance</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {trucks.filter(t => t.status === 'maintenance').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by truck number or location..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <select
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="in-transit">In Transit</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Trucks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrucks.map((truck) => (
          <Card key={truck._id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{truck.truckNumber}</CardTitle>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(truck.status)}`}>
                  {getStatusIcon(truck.status)}
                  {truck.status.charAt(0).toUpperCase() + truck.status.slice(1)}
                </span>
              </div>
              <CardDescription>
                {truck.type} - {truck.capacity} tons capacity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-gray-600">{truck.location || 'Location not set'}</span>
                </div>
                
                {truck.driver && (
                  <div className="flex items-center text-sm">
                    <User className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">{truck.driver.name}</span>
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                
                {truck.status === 'available' && (
                  <Button 
                    size="sm" 
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700"
                    onClick={() => updateTruckStatus(truck._id, 'maintenance')}
                  >
                    Maintenance
                  </Button>
                )}
                
                {truck.status === 'maintenance' && (
                  <Button 
                    size="sm" 
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => updateTruckStatus(truck._id, 'available')}
                  >
                    Mark Available
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Truck Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Add New Truck</CardTitle>
              <CardDescription>
                Add a new truck to your fleet
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="truckNumber">Truck Number *</Label>
                <Input
                  id="truckNumber"
                  placeholder="e.g., MH-12-AB-1234"
                  value={newTruck.truckNumber}
                  onChange={(e) => setNewTruck(prev => ({ ...prev, truckNumber: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity (tons) *</Label>
                <Input
                  id="capacity"
                  type="number"
                  placeholder="e.g., 25"
                  value={newTruck.capacity}
                  onChange={(e) => setNewTruck(prev => ({ ...prev, capacity: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Truck Type *</Label>
                <select
                  id="type"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  value={newTruck.type}
                  onChange={(e) => setNewTruck(prev => ({ ...prev, type: e.target.value as TruckType['type'] }))}
                >
                  <option value="FTL">Full Truck Load (FTL)</option>
                  <option value="Container">Container Transport</option>
                  <option value="Industrial">Industrial Goods</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Current Location</Label>
                <Input
                  id="location"
                  placeholder="e.g., Mumbai Depot"
                  value={newTruck.location}
                  onChange={(e) => setNewTruck(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddModal(false)
                    setNewTruck({ truckNumber: '', capacity: '', type: 'FTL', location: '' })
                  }}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={handleAddTruck}
                  disabled={!newTruck.truckNumber || !newTruck.capacity}
                >
                  Add Truck
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}