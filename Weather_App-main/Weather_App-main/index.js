async function mySubmit() {
  const city = document.getElementById("inputText").value;
  const apiKey = "6b6591661b4b1606ded2707101d527e0";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const results = document.getElementById("results");
  results.className = "results";

  //To display empty data
  if (!city) {
    results.textContent = "Please enter the city";
    results.classList.add("results");

    return;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Sorry, we couldn't find the city. Try another one .");
    }
    const data = await response.json();

    // To fetch relevant data
    const weather = {
      City: data.name,
      Temperature: data.main.temp,
      Humidity: data.main.humidity,
      Description: data.weather[0].description,
      Date: new Date(),
    };

    let emoji = "";
    if (weather.Description.includes("clear")) {
      emoji = "☀️";
    } else if (weather.Description.includes("cloud")) {
      emoji = "☁️";
    } else if (weather.Description.includes("rain")) {
      emoji = "🌧️";
    } else if (weather.Description.includes("storm")) {
      emoji = "⛈️";
    } else if (weather.Description.includes("snow")) {
      emoji = "❄️";
    } else if (
      weather.Description.includes("mist") ||
      weather.Description.includes("fog")
    ) {
      emoji = "🌫️";
    } else {
      emoji = "🌍"; // Default
    }
    //To display fetched data
    results.innerHTML = `
  <h1>${weather.City}</h1>
  <p class="emoji">${emoji}</p>
  <p class="temp">${weather.Temperature}&deg;C</p>
  <p class="humidity">Humidity: ${weather.Humidity}%</p>
  <p class="desc">${weather.Description}</p>
`;
    results.classList.add("results");
  } catch (error) {
    results.innerHTML = `Error:${error.message}`;
    results.classList.add("results");
  }
}
