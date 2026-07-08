import { useEffect, useState } from 'react'

const WEATHER_CODES = {
  0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Icy fog', 51: 'Light drizzle', 61: 'Light rain',
  63: 'Rain', 65: 'Heavy rain', 71: 'Light snow', 73: 'Snow',
  75: 'Heavy snow', 80: 'Rain showers', 95: 'Thunderstorm',
}

export default function WeatherWidget() {
  const [state, setState] = useState({ status: 'loading' })

  useEffect(() => {
    let cancelled = false

    function describeCode(code) {
      return WEATHER_CODES[code] || 'Conditions unavailable'
    }

    function fetchWeather(lat, lon, label) {
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit`
      )
        .then((r) => r.json())
        .then((data) => {
          if (cancelled) return
          setState({
            status: 'ready',
            temp: Math.round(data.current.temperature_2m),
            wind: Math.round(data.current.wind_speed_10m),
            desc: describeCode(data.current.weather_code),
            label,
          })
        })
        .catch(() => !cancelled && setState({ status: 'error' }))
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, 'Your location'),
        () => fetchWeather(40.7128, -74.006, 'New York, NY'), // fallback
        { timeout: 4000 }
      )
    } else {
      fetchWeather(40.7128, -74.006, 'New York, NY')
    }

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="border border-[var(--rule)] px-6 py-5 bg-[var(--parchment)]">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-3">
        Current conditions
      </p>
      {state.status === 'loading' && <p className="text-sm text-[var(--ink-50)]">Reading the sky…</p>}
      {state.status === 'error' && <p className="text-sm text-[var(--ink-50)]">Weather is unavailable right now.</p>}
      {state.status === 'ready' && (
        <div className="flex items-end justify-between">
          <div>
            <p className="font-display text-4xl">{state.temp}°F</p>
            <p className="text-sm text-[var(--ink-70)] mt-1">{state.desc} · {state.label}</p>
          </div>
          <p className="font-mono text-xs text-[var(--ink-50)]">wind {state.wind} mph</p>
        </div>
      )}
    </div>
  )
}
