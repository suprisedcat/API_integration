/**
 * WeatherAPI service — talks to OpenWeather and reduces its response down to
 * the small object the WeatherCard component expects.
 *
 * Target shape (returned by `fetchWeather`):
 *   { temperature: 22, condition: 'Clear', description: 'clear sky',
 *     humidity: 65, windSpeed: 5.2 }
 *
 * The raw API response shape is documented at the bottom of this file.
 */

export class WeatherAPI {
  static BASE_URL = 'https://api.openweathermap.org/data/2.5';
  static API_KEY = 'ec8824d2631749f7baed3068a31cb2f0';

  /**
   * TODO #1a: Build the URL with `city`, `API_KEY`, and `units=metric`, run a
   * `fetch`, and return the transformed response. If the API answers with a
   * 404, throw a "City not found" error so App.js can show the right message.
   * Verify: A real city returns the simple object documented above; a typo
   * throws an error whose message includes "City not found".
   */
  static async fetchWeather(city) {
    const url = `${WeatherAPI.BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${WeatherAPI.API_KEY}&units=metric`;

    const response = await fetch(url);

    if (response.status === 404) {
      throw new Error('City not found');
    }

    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const data = await response.json();
    return WeatherAPI.transformResponse(data);
  }

  /**
   * TODO #1b: Reduce the raw API response to the simple shape App.js renders.
   * Round the temperature with `Math.round`. Pull the condition + description
   * from `data.weather[0]`.
   * Verify: Calling this with the documented sample response returns
   * `{ temperature: 22, condition: 'Clear', description: 'clear sky',
   *    humidity: 65, windSpeed: 5.2 }`.
   */
  static transformResponse(data) {
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    };
  }

  /**
   * Pre-wired helper — pick the right emoji for a condition string.
   */
  static getWeatherIcon(condition) {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Smoke: '🌫️',
      Haze: '🌫️',
      Dust: '🌫️',
      Fog: '🌫️',
      Sand: '🌫️',
      Ash: '🌫️',
      Squall: '💨',
      Tornado: '🌪️',
    };

    return icons[condition] || '🌡️';
  }
}

/**
 * Sample raw API response (for reference while writing transformResponse):
 *
 * {
 *   "weather": [{ "main": "Clear", "description": "clear sky" }],
 *   "main":    { "temp": 22.5, "humidity": 65 },
 *   "wind":    { "speed": 5.2 },
 *   "name":    "London",
 *   "cod":     200
 * }
 */
