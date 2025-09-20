// Your API key
const API_KEY = "797faad967e44407ad85119cfd9003f5";

// Select DOM elements
const form = document.querySelector("#weather-form");
const input = document.querySelector("#city-input");
const weatherInfo = document.querySelector("#weather-info");

// Fetch weather data
async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found ❌");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

// Display weather data
function displayWeather(data) {
  const { name } = data;
  const { icon, description } = data.weather[0];
  const { temp, humidity } = data.main;
  const { speed } = data.wind;

  weatherInfo.innerHTML = `
    <div class="weather-card">
      <h2>${name}</h2>
      <p class="date">${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
      <div class="temp">${Math.round(temp)}°C</div>
      <p class="condition">${description}</p>
      <p><strong>💧 Humidity:</strong> ${humidity}%</p>
      <p><strong>💨 Wind Speed:</strong> ${speed} m/s</p>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    </div>
  `;
}

// Form event listener
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city) {
    getWeather(city);
    input.value = "";
  }
});