// ========== Weather Fetch Function ==========
async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const weatherInfo = document.getElementById("weatherInfo");

  if (!city) {
    weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const apiKey = "3bb19b02344cc96eb23d3559c9705d4e"; //  OpenWeather API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    weatherInfo.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temperature: ${data.main.temp}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      <p>☁️ ${data.weather[0].description}</p>
    `;
  } catch (error) {
    weatherInfo.innerHTML = "<p>City not found or API issue.</p>";
  }
}
