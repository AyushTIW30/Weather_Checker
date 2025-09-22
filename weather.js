
    const apiKey = "15b6b781da0356f50700459d46e9f20f"; // apna OpenWeatherMap API key daalna
    const btn = document.getElementById("searchBtn");

    btn.addEventListener("click", () => {
      let city = document.getElementById("cityInput").value;
      getWeather(city);
    });

    async function getWeather(city) {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      let response = await fetch(url);
      if (response.status == 404) {
        document.getElementById("result").innerHTML = `<p>❌ City not found</p>`;
        return;
      }

      let data = await response.json();

      document.getElementById("result").innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Temp: ${data.main.temp}°C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
        <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
      `;
    }