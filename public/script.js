async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const errorMsg = document.getElementById("errorMsg");
  errorMsg.textContent = "";

  if (!city) {
    errorMsg.textContent = "Please enter a city name";
    return;
  }

  try {
    const response = await fetch(`/api/weather?city=${city}`);
    const data = await response.json();

    if (data.error) {
      errorMsg.textContent = data.error;
      document.getElementById("weatherCard").classList.add("hidden");
      return;
    }

    document.getElementById("cityName").textContent = data.city;
    document.getElementById("temp").textContent = data.temperature;
    document.getElementById("condition").textContent = data.condition;
    document.getElementById("humidity").textContent = data.humidity;
    document.getElementById("wind").textContent = data.windSpeed;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.icon}@2x.png`;

    document.getElementById("weatherCard").classList.remove("hidden");
    loadHistory();
  } catch (error) {
    errorMsg.textContent = "Something went wrong";
  }
}

async function loadHistory() {
  const response = await fetch("/api/history");
  const history = await response.json();

  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.city} - ${item.temperature}°C - ${item.condition}`;
    historyList.appendChild(li);
  });
}

loadHistory();