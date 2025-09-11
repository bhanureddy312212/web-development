const apiKey = "ef41ba436e2285a45d2551db6ff8898b";
const getWeatherBtn = document.getElementById("getWeather");
const clearHistoryBtn = document.getElementById("clearHistory");
const weatherResult = document.getElementById("weatherResult");
const forecastDiv = document.getElementById("forecast");
const cityInput = document.getElementById("cityInput");

function fetchForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.cod === "404") {
        forecastDiv.innerHTML = "";
      } else {
        let forecastHTML = "<h3>5-Day Forecast</h3>";
        for (let i = 0; i < data.list.length; i += 8) {
          const item = data.list[i];
          const date = new Date(item.dt_txt).toLocaleDateString();
          const temp = item.main.temp;
          const condition = item.weather[0].main;

          forecastHTML += `
            <div>
              <p>${date}</p>
              <p>${temp} °C</p>
              <p>${condition}</p>
            </div>
          `;
        }
        forecastDiv.innerHTML = forecastHTML;
      }
    })
    .catch(() => {
      forecastDiv.innerHTML = "";
    });
}

function fetchWeather(city) {
  weatherResult.innerHTML = "<p>Loading...</p>";
  forecastDiv.innerHTML = "";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        weatherResult.innerHTML = "<p>City not found. Try again.</p>";
      } else {
        const cityName = data.name;
        const temp = data.main.temp;
        const condition = data.weather[0].description;

        weatherResult.innerHTML = `
          <h2>${cityName}</h2>
          <p>Temperature: ${temp} °C</p>
          <p>Condition: ${condition}</p>
        `;

        localStorage.setItem("lastCity", city);
        fetchForecast(city);
      }
    })
    .catch(() => {
      weatherResult.innerHTML = "<p>Error fetching weather. Check console.</p>";
    });
}

getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name");
    return;
  }
  fetchWeather(city);
});

clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("lastCity");
  weatherResult.innerHTML = "";
  forecastDiv.innerHTML = "";
});

window.addEventListener("load", () => {
  const savedCity = localStorage.getItem("lastCity");
  if (savedCity) {
    cityInput.value = savedCity;
    fetchWeather(savedCity);
  }
});