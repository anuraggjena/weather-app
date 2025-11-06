const apiKey = "53bd4741a3139dbb32363f1d2d0df8df";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherDiv = document.getElementById("weather");
const errorEl = document.getElementById("error");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return showError("Please enter a city name.");
  getWeather(city);
});

// Press Enter to search
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchBtn.click();
  }
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
  }
}

function displayWeather(data) {
  errorEl.textContent = "";
  const { name, main, weather } = data;

  document.getElementById("cityName").textContent = name;
  document.getElementById("temp").textContent = `${Math.round(main.temp)}°C`;
  document.getElementById("desc").textContent = weather[0].description;
  document.getElementById("icon").src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  document.getElementById("icon").alt = weather[0].description;
}

function showError(msg) {
  weatherDiv.querySelector("#cityName").textContent = "";
  weatherDiv.querySelector("#temp").textContent = "";
  weatherDiv.querySelector("#desc").textContent = "";
  document.getElementById("icon").src = "";
  errorEl.textContent = msg;
}
