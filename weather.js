
    const apiKey = "a8241820df699a07f1ce3cb11ac3cd75";

    function getWeather() {
      const city = document.getElementById("city").value;
      const result = document.getElementById("result");

      if (city === "") {
        result.innerHTML = "<p>Please enter a city name</p>";
        return;
      }

      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
          if (data.cod !== 200) {
            result.innerHTML = "<p>City not found</p>";
            return;
          }

          result.innerHTML = `
            <p><strong>${data.name}</strong></p>
            <p class="temp">${data.main.temp} °C</p>
            <p>${data.weather[0].description}</p>
          `;
        })
        .catch(() => {
          result.innerHTML = "<p>Error fetching data</p>";
        });
    }
