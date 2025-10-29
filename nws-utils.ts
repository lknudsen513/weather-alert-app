export interface NWSAlert {
  id: string
  event: string
  headline: string
  description: string
  severity: string
  urgency: string
  certainty: string
  onset: string
  expires: string
  senderName: string
  instruction?: string
  areaDesc: string
}

// Translate technical NWS terms to plain English
export function translateAlertToPlainEnglish(alert: NWSAlert): {
  title: string
  summary: string
  urgencyLevel: string
  whatToDo: string
  severityColor: string
} {
  const eventType = alert.event.toLowerCase()
  
  // Determine severity color
  let severityColor = 'bg-gray-500'
  if (alert.severity === 'Extreme') severityColor = 'bg-red-600'
  else if (alert.severity === 'Severe') severityColor = 'bg-orange-500'
  else if (alert.severity === 'Moderate') severityColor = 'bg-yellow-500'
  else if (alert.severity === 'Minor') severityColor = 'bg-blue-500'
  
  // Simplify urgency
  let urgencyLevel = 'Monitor conditions'
  if (alert.urgency === 'Immediate') urgencyLevel = 'Act immediately'
  else if (alert.urgency === 'Expected') urgencyLevel = 'Act soon'
  else if (alert.urgency === 'Future') urgencyLevel = 'Be prepared'
  
  // Simplify the headline
  let title = alert.event
  let summary = alert.headline
  let whatToDo = alert.instruction || 'Follow local guidance and stay informed.'
  
  // Plain English translations for common alerts
  if (eventType.includes('winter storm')) {
    title = 'Winter Storm'
    summary = 'Heavy snow, ice, and dangerous travel conditions expected. Roads may become impassable.'
    whatToDo = 'Avoid travel if possible. Stock up on supplies. Keep emergency kit in your car if you must travel.'
  } else if (eventType.includes('blizzard')) {
    title = 'Blizzard'
    summary = 'Severe winter storm with strong winds and heavy snow. Whiteout conditions likely.'
    whatToDo = 'Stay indoors. Do not travel. Life-threatening conditions outside.'
  } else if (eventType.includes('ice storm')) {
    title = 'Ice Storm'
    summary = 'Significant ice accumulation expected. Power outages and dangerous travel likely.'
    whatToDo = 'Avoid travel. Charge devices. Have flashlights and batteries ready.'
  } else if (eventType.includes('freeze') || eventType.includes('frost')) {
    title = eventType.includes('hard freeze') ? 'Hard Freeze' : 'Freeze/Frost'
    summary = 'Temperatures will drop below freezing. Protect sensitive plants and pipes.'
    whatToDo = 'Cover outdoor plants. Protect exposed pipes. Bring pets indoors.'
  } else if (eventType.includes('tornado')) {
    title = 'Tornado Warning'
    summary = 'Tornado detected or imminent. This is a life-threatening situation.'
    whatToDo = 'TAKE SHELTER NOW in a basement or interior room on the lowest floor. Protect your head.'
  } else if (eventType.includes('severe thunderstorm')) {
    title = 'Severe Thunderstorm'
    summary = 'Strong thunderstorms with damaging winds, large hail, or dangerous lightning.'
    whatToDo = 'Move indoors immediately. Stay away from windows. Avoid using corded phones.'
  } else if (eventType.includes('flash flood')) {
    title = 'Flash Flood'
    summary = 'Sudden and severe flooding occurring or imminent. Move to higher ground immediately.'
    whatToDo = 'Move to higher ground NOW. Do not walk or drive through flood waters. Turn around, don\'t drown.'
  } else if (eventType.includes('flood')) {
    title = 'Flood Warning'
    summary = 'Flooding expected or occurring. Low-lying areas may be inundated.'
    whatToDo = 'Avoid flooded areas. Never drive through standing water. Be ready to evacuate if told to do so.'
  } else if (eventType.includes('hurricane')) {
    title = 'Hurricane Warning'
    summary = 'Hurricane conditions expected within 36 hours. Prepare for extreme winds, flooding, and power outages.'
    whatToDo = 'Complete storm preparations. Board up windows. Evacuate if ordered. Stock emergency supplies.'
  } else if (eventType.includes('tropical storm')) {
    title = 'Tropical Storm'
    summary = 'Tropical storm conditions expected with strong winds and heavy rain.'
    whatToDo = 'Secure outdoor items. Stock up on supplies. Monitor for potential evacuation orders.'
  } else if (eventType.includes('heat')) {
    title = eventType.includes('excessive') ? 'Excessive Heat' : 'Heat Advisory'
    summary = 'Dangerously hot temperatures. Heat-related illness risk is high, especially for vulnerable people.'
    whatToDo = 'Stay hydrated. Limit outdoor activity. Check on elderly neighbors. Never leave kids or pets in cars.'
  } else if (eventType.includes('wind')) {
    title = 'High Wind Warning'
    summary = 'Dangerous winds expected. Power outages and downed trees possible.'
    whatToDo = 'Secure loose outdoor items. Avoid travel if possible. Stay away from windows.'
  } else if (eventType.includes('fire weather')) {
    title = 'Fire Weather Warning'
    summary = 'Critical fire conditions. Any fires that start may spread rapidly.'
    whatToDo = 'Avoid outdoor burning. Be prepared to evacuate if fire starts nearby.'
  }
  
  return {
    title,
    summary,
    urgencyLevel,
    whatToDo,
    severityColor
  }
}

// Categorize alerts for filtering
export function categorizeAlert(eventType: string): string {
  const event = eventType.toLowerCase()
  
  if (event.includes('freeze') || event.includes('frost')) return 'Freeze/Frost'
  if (event.includes('tornado') || event.includes('severe thunderstorm')) return 'Severe Weather'
  if (event.includes('flood') || event.includes('flash flood')) return 'Flood'
  if (event.includes('hurricane') || event.includes('tropical')) return 'Hurricane/Tropical'
  if (event.includes('winter') || event.includes('blizzard') || event.includes('ice storm') || event.includes('snow')) return 'Winter Weather'
  if (event.includes('heat')) return 'Heat'
  if (event.includes('wind')) return 'Wind'
  if (event.includes('fire')) return 'Fire Weather'
  
  return 'Other'
}

// Get all available alert categories
export function getAlertCategories(): string[] {
  return [
    'All Alerts',
    'Severe Weather',
    'Flood',
    'Hurricane/Tropical',
    'Winter Weather',
    'Freeze/Frost',
    'Heat',
    'Wind',
    'Fire Weather',
    'Other'
  ]
}
