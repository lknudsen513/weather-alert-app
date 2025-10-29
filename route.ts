import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { NWSAlert, categorizeAlert } from '@/lib/nws-utils'

export async function POST(request: NextRequest) {
  try {
    const { zipCode } = await request.json()
    
    if (!zipCode || !/^\d{5}$/.test(zipCode)) {
      return NextResponse.json(
        { error: 'Invalid ZIP code. Please enter a 5-digit US ZIP code.' },
        { status: 400 }
      )
    }
    
    // Step 1: Convert ZIP code to coordinates using NWS geocoding
    const geocodeResponse = await fetch(
      `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${zipCode}&benchmark=2020&format=json`
    )
    
    if (!geocodeResponse.ok) {
      return NextResponse.json(
        { error: 'Unable to locate ZIP code. Please try again.' },
        { status: 500 }
      )
    }
    
    const geocodeData = await geocodeResponse.json()
    
    if (!geocodeData.result?.addressMatches?.[0]) {
      return NextResponse.json(
        { error: 'ZIP code not found. Please verify and try again.' },
        { status: 404 }
      )
    }
    
    const { x: lon, y: lat } = geocodeData.result.addressMatches[0].coordinates
    
    // Step 2: Get the NWS grid point for the coordinates
    const pointResponse = await fetch(
      `https://api.weather.gov/points/${lat},${lon}`,
      {
        headers: {
          'User-Agent': '(WeatherAlertsApp, contact@example.com)',
          'Accept': 'application/json'
        }
      }
    )
    
    if (!pointResponse.ok) {
      return NextResponse.json(
        { error: 'Unable to retrieve weather data for this location.' },
        { status: 500 }
      )
    }
    
    const pointData = await pointResponse.json()
    const county = pointData.properties.county
    
    // Step 3: Get active alerts for the county/zone
    const alertsResponse = await fetch(
      `https://api.weather.gov/alerts/active?point=${lat},${lon}`,
      {
        headers: {
          'User-Agent': '(WeatherAlertsApp, contact@example.com)',
          'Accept': 'application/json'
        }
      }
    )
    
    if (!alertsResponse.ok) {
      return NextResponse.json(
        { error: 'Unable to retrieve weather alerts.' },
        { status: 500 }
      )
    }
    
    const alertsData = await alertsResponse.json()
    
    // Parse and format alerts
    const alerts: NWSAlert[] = alertsData.features.map((feature: any) => ({
      id: feature.id,
      event: feature.properties.event,
      headline: feature.properties.headline,
      description: feature.properties.description,
      severity: feature.properties.severity,
      urgency: feature.properties.urgency,
      certainty: feature.properties.certainty,
      onset: feature.properties.onset,
      expires: feature.properties.expires,
      senderName: feature.properties.senderName,
      instruction: feature.properties.instruction,
      areaDesc: feature.properties.areaDesc
    }))
    
    // Get unique alert types
    const alertTypes = [...new Set(alerts.map(alert => categorizeAlert(alert.event)))]
    
    // Step 4: Save search to Supabase
    const { error: dbError } = await supabase
      .from('alert_searches')
      .insert({
        zip_code: zipCode,
        search_timestamp: new Date().toISOString(),
        alerts_found: alerts.length,
        alert_types: alertTypes
      })
    
    if (dbError) {
      console.error('Database error:', dbError)
      // Don't fail the request if database insert fails
    }
    
    return NextResponse.json({
      zipCode,
      location: geocodeData.result.addressMatches[0].matchedAddress,
      alerts,
      totalAlerts: alerts.length
    })
    
  } catch (error) {
    console.error('Error fetching alerts:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
