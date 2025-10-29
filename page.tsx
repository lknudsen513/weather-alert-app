'use client'

import { useState } from 'react'
import { Search, AlertTriangle, CheckCircle, MapPin, Clock, Info } from 'lucide-react'
import { NWSAlert, translateAlertToPlainEnglish, categorizeAlert, getAlertCategories } from '@/lib/nws-utils'

export default function Home() {
  const [zipCode, setZipCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [alerts, setAlerts] = useState<NWSAlert[]>([])
  const [location, setLocation] = useState('')
  const [error, setError] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('All Alerts')
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!/^\d{5}$/.test(zipCode)) {
      setError('Please enter a valid 5-digit ZIP code')
      return
    }
    
    setLoading(true)
    setError('')
    setHasSearched(true)
    
    try {
      const response = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ zipCode })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        setError(data.error || 'Failed to fetch alerts')
        setAlerts([])
        setLocation('')
        return
      }
      
      setAlerts(data.alerts)
      setLocation(data.location)
      setSelectedFilter('All Alerts')
      
    } catch (err) {
      setError('Unable to connect to the weather service. Please try again.')
      setAlerts([])
      setLocation('')
    } finally {
      setLoading(false)
    }
  }

  const filteredAlerts = selectedFilter === 'All Alerts'
    ? alerts
    : alerts.filter(alert => categorizeAlert(alert.event) === selectedFilter)

  const categories = getAlertCategories()

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Weather Alert Finder</h1>
          </div>
          <p className="mt-2 text-gray-600">Search for active weather alerts by ZIP code</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
                Enter ZIP Code
              </label>
              <input
                type="text"
                id="zipCode"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                placeholder="e.g., 10001"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                disabled={loading}
                maxLength={5}
              />
            </div>
            <div className="sm:mt-7">
              <button
                type="submit"
                disabled={loading || zipCode.length !== 5}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    Search Alerts
                  </>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <Info className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800">{error}</p>
            </div>
          )}
        </div>

        {/* Location Display */}
        {location && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center gap-3">
            <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0" />
            <p className="text-blue-900">
              <span className="font-semibold">Searching:</span> {location}
            </p>
          </div>
        )}

        {/* No Alerts Message */}
        {hasSearched && !loading && alerts.length === 0 && !error && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-900 mb-2">All Clear!</h2>
            <p className="text-green-700">There are no active weather alerts for this location.</p>
          </div>
        )}

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div>
            {/* Filter Buttons */}
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Filter by Alert Type:</h2>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const count = category === 'All Alerts'
                    ? alerts.length
                    : alerts.filter(alert => categorizeAlert(alert.event) === category).length
                  
                  if (category !== 'All Alerts' && count === 0) return null
                  
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedFilter(category)}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        selectedFilter === category
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Alert Cards */}
            <div className="space-y-6">
              {filteredAlerts.length === 0 ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                  <p className="text-gray-600">No alerts in this category.</p>
                </div>
              ) : (
                filteredAlerts.map((alert) => {
                  const translated = translateAlertToPlainEnglish(alert)
                  const category = categorizeAlert(alert.event)
                  
                  return (
                    <div key={alert.id} className="bg-white rounded-lg shadow-md overflow-hidden border-l-4" style={{ borderLeftColor: translated.severityColor.replace('bg-', '#') }}>
                      <div className="p-6">
                        {/* Alert Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${translated.severityColor}`}>
                                {alert.severity}
                              </span>
                              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-200 text-gray-700">
                                {category}
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">
                              {translated.title}
                            </h3>
                            <p className="text-sm text-gray-600">{alert.areaDesc}</p>
                          </div>
                        </div>

                        {/* Plain English Summary */}
                        <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <h4 className="font-semibold text-blue-900 mb-2">What's Happening:</h4>
                          <p className="text-blue-800">{translated.summary}</p>
                        </div>

                        {/* Urgency */}
                        <div className="mb-4 flex items-center gap-2">
                          <Clock className="h-5 w-5 text-orange-600" />
                          <span className="font-semibold text-gray-900">Urgency:</span>
                          <span className="text-orange-600 font-medium">{translated.urgencyLevel}</span>
                        </div>

                        {/* What To Do */}
                        <div className="mb-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <h4 className="font-semibold text-yellow-900 mb-2">What You Should Do:</h4>
                          <p className="text-yellow-800">{translated.whatToDo}</p>
                        </div>

                        {/* Timing */}
                        <div className="text-sm text-gray-600 border-t pt-4">
                          <p className="mb-1">
                            <span className="font-semibold">Starts:</span>{' '}
                            {new Date(alert.onset).toLocaleString()}
                          </p>
                          <p>
                            <span className="font-semibold">Expires:</span>{' '}
                            {new Date(alert.expires).toLocaleString()}
                          </p>
                        </div>

                        {/* Official Description (Expandable) */}
                        <details className="mt-4">
                          <summary className="cursor-pointer text-blue-600 font-medium hover:text-blue-700">
                            View Official NWS Description
                          </summary>
                          <div className="mt-3 p-4 bg-gray-50 rounded-lg text-sm text-gray-700 border border-gray-200">
                            <p className="whitespace-pre-wrap">{alert.description}</p>
                          </div>
                        </details>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            Data provided by the National Weather Service (NWS) • Not for emergency use • Always follow local authorities' guidance
          </p>
        </div>
      </footer>
    </div>
  )
}
