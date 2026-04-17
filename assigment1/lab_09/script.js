const API_KEY="a8c1fc71e383cc9fc07d22e778ba042c";

async function getWeather(){
const city=document.getElementById("city").value.trim();

if(city===""){
alert("Please enter a city name");
return;
}

try{
const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

if(!response.ok){
throw new Error("City not found");
}

const data=await response.json();

displayWeather(data);
}catch(error){
alert(error.message);
}
}

function displayWeather(data){
document.getElementById("weather-result").classList.remove("hidden");

document.getElementById("city-name").textContent=
`${data.name}, ${data.sys.country}`;

document.getElementById("temp").textContent=
`🌡 Temperature: ${data.main.temp} °C`;

document.getElementById("condition").textContent=
`☁ Condition: ${data.weather[0].main}`;

document.getElementById("humidity").textContent=
`💧 Humidity: ${data.main.humidity}%`;

document.getElementById("wind").textContent=
`🌬 Wind Speed: ${data.wind.speed} m/s`;
}