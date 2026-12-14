console.log("javascript connected!");

const carousel = new bootstrap.Carousel("#homeCarousel", {
  interval: 2000,
  pause: false,
});
/*
// when the pause button is clicked, pause the carousel
const carouselPause = document.getElementById("carouselPause");
carouselPause.addEventListener("click", function () {
  console.log("pausing the carousel");
  carousel.pause();
});

// when the play button is clicked, begin cycling through the images
const carouselPlay = document.getElementById("carouselPlay");
carouselPlay.addEventListener("click", function () {
  console.log("cycle the carousel");
  carousel.cycle();
});
*/

const carouselButton = document.getElementById("carouselButton");
const faIcon = document.getElementById("faButton");

carouselButton.addEventListener("click", function () {
  if (faIcon.classList.contains("fa-pause")) {
    faIcon.classList.remove("fa-pause");
    faIcon.classList.add("fa-play");
    carousel.pause();
  } else {
    faIcon.classList.remove("fa-play");
    faIcon.classList.add("fa-pause");
    carousel.cycle();
  }
});

async function fetchWeather() {
  const apiKey = process.env.OPEN_WEATHER_API_KEY;
  let city = "Seattle,US";
  try {
    //Get City details
    //let urlCity = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${apiKey}`;
    //let rspn = await fetch(urlCity);
    //let cityJson = await rspn.json();
    //console.log(cityJson);

    //Get weather for the city
    let urlWeather = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=imperial`;
    let response = await fetch(urlWeather);
    let wthrJson = await response.json();
    displayWeather(wthrJson);
  } catch (err) {
    console.log(err);
  }
}

function displayWeather(wthrJson) {
  console.log(wthrJson);
  //console.log(wthrJson.weather[0].description);
  //console.log(wthrJson.weather[0].icon);
  //console.log(wthrJson.main.temp);

  const img = document.createElement("img");
  img.src = `https://openweathermap.org/img/w/${wthrJson.weather[0].icon}.png`;
  img.alt = "current weather icon";
  document.querySelector("#weather-icon").appendChild(img);
  document.querySelector("#weather-temp").textContent =
    `${wthrJson.main.temp}\u00B0\nFeelsLike : ${wthrJson.main.feels_like}\u00B0`;
  document.querySelector("#weather-description").textContent =
    `${wthrJson.weather[0].description}\nWind Speed : ${wthrJson.wind.speed}`;
}
fetchWeather();
