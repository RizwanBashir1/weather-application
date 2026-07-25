/*=========================================
Weather World Pro
script.js - Part 1
=========================================*/

// ============================
// OpenWeather API Key
// ============================

const apiKey = "YOUR_API_KEY";

// ============================
// HTML Elements
// ============================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const feels = document.getElementById("feels");
const country = document.getElementById("country");
const timezone = document.getElementById("timezone");

const weatherIcon = document.getElementById("weatherIcon");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

// ============================
// Live Clock
// ============================

function updateClock(){

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString();

    document.getElementById("date").innerHTML =
        now.toDateString();

}

updateClock();

setInterval(updateClock,1000);

// ============================
// Loading
// ============================

function showLoading(){

    if(loading){

        loading.style.display="flex";

    }

}

function hideLoading(){

    if(loading){

        loading.style.display="none";

    }

}

// ============================
// Error
// ============================

function showError(msg){

    if(error){

        error.style.display="block";

        error.innerHTML=msg;

    }

}

// ============================
// Weather Icon
// ============================

function updateWeatherIcon(weather){

    weather=weather.toLowerCase();

    if(weather.includes("clear")){

        weatherIcon.src="images/sunny.png";

    }

    else if(weather.includes("cloud")){

        weatherIcon.src="images/cloudy.png";

    }

    else if(weather.includes("rain")){

        weatherIcon.src="images/rain.png";

    }

    else if(weather.includes("drizzle")){

        weatherIcon.src="images/rain.png";

    }

    else if(weather.includes("thunder")){

        weatherIcon.src="images/storm.png";

    }

    else if(weather.includes("snow")){

        weatherIcon.src="images/snow.png";

    }

    else if(weather.includes("mist")){

        weatherIcon.src="images/fog.png";

    }

    else{

        weatherIcon.src="images/weather.png";

    }

}

// ============================
// Dynamic Background
// ============================

function updateBackground(weather){

    weather=weather.toLowerCase();

    if(weather.includes("clear")){

        document.body.style.background=
        "linear-gradient(135deg,#ff512f,#f09819)";

    }

    else if(weather.includes("cloud")){

        document.body.style.background=
        "linear-gradient(135deg,#485563,#29323c)";

    }

    else if(weather.includes("rain")){

        document.body.style.background=
        "linear-gradient(135deg,#283e51,#4b79a1)";

    }

    else if(weather.includes("snow")){

        document.body.style.background=
        "linear-gradient(135deg,#83a4d4,#b6fbff)";

    }

    else if(weather.includes("thunder")){

        document.body.style.background=
        "linear-gradient(135deg,#232526,#414345)";

    }

}

// ============================
// Current Weather
// ============================

async function getWeather(city){

    try{

        showLoading();

        const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

        );

        if(!response.ok){

            throw new Error("City Not Found");

        }

        const data=await response.json();

        cityName.innerHTML=data.name;

        temperature.innerHTML=
        Math.round(data.main.temp)+"°C";

        description.innerHTML=
        data.weather[0].main;

        humidity.innerHTML=
        data.main.humidity+"%";

        wind.innerHTML=
        data.wind.speed+" km/h";

        pressure.innerHTML=
        data.main.pressure+" hPa";

        visibility.innerHTML=
        (data.visibility/1000)+" km";

        feels.innerHTML=
        Math.round(data.main.feels_like)+"°C";

        country.innerHTML=
        data.sys.country;

        timezone.innerHTML=
        "GMT "+(data.timezone/3600);

        updateWeatherIcon(data.weather[0].main);

        updateBackground(data.weather[0].main);

        hideLoading();

    }

    catch(err){

        hideLoading();

        showError(err.message);

    }

}

// ============================
// Search Button
// ============================

searchBtn.addEventListener("click",()=>{

    const city=cityInput.value.trim();

    if(city===""){

        alert("Please Enter City Name");

        return;

    }

    getWeather(city);

});

// ============================
// Enter Key Search
// ============================

cityInput.addEventListener("keyup",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});

// ============================
// Current Location Weather
// ============================

function currentLocation(){

    if(!navigator.geolocation){

        return;

    }

    navigator.geolocation.getCurrentPosition(

        async(position)=>{

            const lat=position.coords.latitude;

            const lon=position.coords.longitude;

            const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`

            );

            const data=await response.json();

            cityName.innerHTML=data.name;

            temperature.innerHTML=
            Math.round(data.main.temp)+"°C";

            description.innerHTML=
            data.weather[0].main;

            humidity.innerHTML=
            data.main.humidity+"%";

            wind.innerHTML=
            data.wind.speed+" km/h";

            pressure.innerHTML=
            data.main.pressure+" hPa";

            visibility.innerHTML=
            (data.visibility/1000)+" km";

            feels.innerHTML=
            Math.round(data.main.feels_like)+"°C";

            country.innerHTML=
            data.sys.country;

            timezone.innerHTML=
            "GMT "+(data.timezone/3600);

            updateWeatherIcon(data.weather[0].main);

            updateBackground(data.weather[0].main);

        }

    );

}

// ============================
// Auto Load Current Location
// ============================

currentLocation();
/*=========================================
Weather World Pro
script.js - Part 2
=========================================*/

// =====================================
// HOURLY FORECAST
// =====================================

async function getForecast(city){

    try{

        const response = await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        updateHourlyForecast(data.list);

        updateWeeklyForecast(data.list);

    }

    catch(error){

        console.log(error);

    }

}

// =====================================
// UPDATE HOURLY FORECAST
// =====================================

function updateHourlyForecast(list){

    for(let i=0;i<5;i++){

        const item=list[i];

        const time=new Date(item.dt*1000);

        document.getElementById("hour"+(i+1)).innerHTML=
        time.toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        });

        document.getElementById("temp"+(i+1)).innerHTML=
        Math.round(item.main.temp)+"°C";

        document.getElementById("desc"+(i+1)).innerHTML=
        item.weather[0].main;

        changeForecastIcon(

            "hourIcon"+(i+1),

            item.weather[0].main

        );

    }

}

// =====================================
// WEEKLY FORECAST
// =====================================

function updateWeeklyForecast(list){

    let index=0;

    for(let i=0;i<list.length;i+=8){

        if(index>=7) break;

        const item=list[i];

        const date=new Date(item.dt*1000);

        const day=date.toLocaleDateString("en-US",{

            weekday:"long"

        });

        document.getElementById("day"+(index+1)).innerHTML=day;

        document.getElementById("dayTemp"+(index+1)).innerHTML=
        Math.round(item.main.temp)+"°C";

        document.getElementById("dayDesc"+(index+1)).innerHTML=
        item.weather[0].main;

        changeForecastIcon(

            "dayIcon"+(index+1),

            item.weather[0].main

        );

        index++;

    }

}

// =====================================
// ICONS
// =====================================

function changeForecastIcon(id,weather){

    weather=weather.toLowerCase();

    const icon=document.getElementById(id);

    if(weather.includes("clear")){

        icon.src="images/sunny.png";

    }

    else if(weather.includes("cloud")){

        icon.src="images/cloudy.png";

    }

    else if(weather.includes("rain")){

        icon.src="images/rain.png";

    }

    else if(weather.includes("snow")){

        icon.src="images/snow.png";

    }

    else if(weather.includes("thunder")){

        icon.src="images/storm.png";

    }

    else{

        icon.src="images/weather.png";

    }

}

// =====================================
// SUNRISE & SUNSET
// =====================================

function updateSun(data){

    if(document.getElementById("sunrise")){

        const sunrise=new Date(
            data.sys.sunrise*1000
        );

        const sunset=new Date(
            data.sys.sunset*1000
        );

        document.getElementById("sunrise").innerHTML=
        sunrise.toLocaleTimeString();

        document.getElementById("sunset").innerHTML=
        sunset.toLocaleTimeString();

    }

}

// =====================================
// DAY NIGHT MODE
// =====================================

function updateTheme(){

    const hour=new Date().getHours();

    if(hour>=18 || hour<=6){

        document.body.classList.add("night");

    }

    else{

        document.body.classList.remove("night");

    }

}

updateTheme();

setInterval(updateTheme,60000);

// =====================================
// AUTO REFRESH
// =====================================

setInterval(()=>{

    const city=cityName.innerHTML;

    if(city!=""){

        getWeather(city);

        getForecast(city);

    }

},60000);

// =====================================
// SEARCH FORECAST
// =====================================

searchBtn.addEventListener("click",()=>{

    const city=cityInput.value.trim();

    if(city!=""){

        getForecast(city);

    }

});

// =====================================
// ENTER KEY FORECAST
// =====================================

cityInput.addEventListener("keyup",(e)=>{

    if(e.key==="Enter"){

        getForecast(cityInput.value);

    }

});

// =====================================
// LOAD DEFAULT CITY
// =====================================

window.onload=function(){

    getWeather("Islamabad");

    getForecast("Islamabad");

};

// =====================================
// WEATHER ANIMATION
// =====================================

function weatherAnimation(weather){

    weather=weather.toLowerCase();

    const rain=document.querySelector(".rain");

    const snow=document.querySelector(".snow");

    const sun=document.querySelector(".sun");

    if(rain){

        rain.style.display="none";

    }

    if(snow){

        snow.style.display="none";

    }

    if(sun){

        sun.style.display="none";

    }

    if(weather.includes("clear")){

        if(sun){

            sun.style.display="block";

        }

    }

    else if(weather.includes("rain")){

        if(rain){

            rain.style.display="block";

        }

    }

    else if(weather.includes("snow")){

        if(snow){

            snow.style.display="block";

        }

    }

}
/*=========================================
Weather World Pro
script.js - Part 3
=========================================*/

// =====================================
// WEATHER BACKGROUND EFFECTS
// =====================================

function changeWeatherBackground(weather){

    weather = weather.toLowerCase();

    document.body.classList.remove(
        "sunny",
        "cloudy",
        "rainy",
        "snowy",
        "storm"
    );

    if(weather.includes("clear")){

        document.body.classList.add("sunny");

    }

    else if(weather.includes("cloud")){

        document.body.classList.add("cloudy");

    }

    else if(weather.includes("rain")){

        document.body.classList.add("rainy");

    }

    else if(weather.includes("snow")){

        document.body.classList.add("snowy");

    }

    else{

        document.body.classList.add("storm");

    }

}

// =====================================
// LIVE DIGITAL CLOCK
// =====================================

function liveClock(){

    const now = new Date();

    const h = String(now.getHours()).padStart(2,"0");
    const m = String(now.getMinutes()).padStart(2,"0");
    const s = String(now.getSeconds()).padStart(2,"0");

    const time = h + ":" + m + ":" + s;

    if(document.getElementById("clock")){

        document.getElementById("clock").innerHTML=time;

    }

}

setInterval(liveClock,1000);

// =====================================
// LIVE DATE
// =====================================

function liveDate(){

    const now = new Date();

    const options = {

        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"

    };

    if(document.getElementById("date")){

        document.getElementById("date").innerHTML=
        now.toLocaleDateString("en-US",options);

    }

}

liveDate();

// =====================================
// WEATHER QUOTES
// =====================================

const quotes=[

"Enjoy the sunshine ☀️",

"Take an umbrella ☔",

"Clouds are beautiful ☁️",

"Stay warm ❄️",

"Thunder is coming ⚡",

"Have a wonderful day ❤️",

"Weather changes every moment 🌎"

];

function randomQuote(){

    if(document.getElementById("quote")){

        let index=Math.floor(Math.random()*quotes.length);

        document.getElementById("quote").innerHTML=quotes[index];

    }

}

randomQuote();

setInterval(randomQuote,10000);

// =====================================
// TEMPERATURE COLOR
// =====================================

function temperatureColor(temp){

    if(!temperature) return;

    if(temp>=35){

        temperature.style.color="#ff3b30";

    }

    else if(temp>=25){

        temperature.style.color="#FFD700";

    }

    else if(temp>=15){

        temperature.style.color="#00E5FF";

    }

    else{

        temperature.style.color="#90CAF9";

    }

}

// =====================================
// SEARCH HISTORY
// =====================================

let historyList=[];

function saveHistory(city){

    if(historyList.includes(city)) return;

    historyList.push(city);

    localStorage.setItem(

        "weatherHistory",

        JSON.stringify(historyList)

    );

}

function loadHistory(){

    const data=localStorage.getItem("weatherHistory");

    if(data){

        historyList=JSON.parse(data);

    }

}

loadHistory();

// =====================================
// REFRESH BUTTON
// =====================================

const refresh=document.getElementById("refreshBtn");

if(refresh){

refresh.addEventListener("click",()=>{

    const city=cityName.innerHTML;

    if(city!=""){

        getWeather(city);

        getForecast(city);

    }

});

}

// =====================================
// AUTO REFRESH
// =====================================

setInterval(()=>{

    const city=cityName.innerHTML;

    if(city!=""){

        getWeather(city);

        getForecast(city);

    }

},60000);

// =====================================
// LOADING SPINNER
// =====================================

function showSpinner(){

    if(loading){

        loading.style.display="flex";

    }

}

function hideSpinner(){

    if(loading){

        loading.style.display="none";

    }

}

// =====================================
// WEATHER SOUND
// =====================================

function playWeatherSound(weather){

    weather=weather.toLowerCase();

    let audio;

    if(weather.includes("rain")){

        audio=new Audio("sounds/rain.mp3");

    }

    else if(weather.includes("storm")){

        audio=new Audio("sounds/thunder.mp3");

    }

    else{

        return;

    }

    audio.volume=0.2;

    audio.play();

}

// =====================================
// GREETING MESSAGE
// =====================================

function greeting(){

    const hour=new Date().getHours();

    let msg="";

    if(hour<12){

        msg="Good Morning";

    }

    else if(hour<18){

        msg="Good Afternoon";

    }

    else{

        msg="Good Evening";

    }

    if(document.getElementById("greeting")){

        document.getElementById("greeting").innerHTML=msg;

    }

}

greeting();

// =====================================
// SCROLL TO TOP
// =====================================

const topBtn=document.getElementById("topBtn");

if(topBtn){

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

}

// =====================================
// ONLINE / OFFLINE
// =====================================

window.addEventListener("online",()=>{

    console.log("Internet Connected");

});

window.addEventListener("offline",()=>{

    alert("No Internet Connection");

});

// =====================================
// START APPLICATION
// =====================================

window.addEventListener("load",()=>{

    liveClock();

    liveDate();

    greeting();

});
/*=========================================
Weather World Pro
script.js - Part 4 (Final)
=========================================*/

// ===============================
// WEATHER ALERTS
// ===============================

function weatherAlert(weather){

    weather = weather.toLowerCase();

    let message = "";

    if(weather.includes("storm")){

        message = "⚠ Thunderstorm Warning";

    }

    else if(weather.includes("rain")){

        message = "☔ Carry an Umbrella";

    }

    else if(weather.includes("snow")){

        message = "❄ Heavy Snowfall Expected";

    }

    else if(weather.includes("clear")){

        message = "☀ Enjoy Your Day";

    }

    else{

        message = "🌤 Weather is Normal";

    }

    const alertBox = document.getElementById("weatherAlert");

    if(alertBox){

        alertBox.innerHTML = message;

    }

}

// ===============================
// UV INDEX DEMO
// ===============================

function randomUV(){

    let uv = (Math.random()*10).toFixed(1);

    const uvBox = document.getElementById("uv");

    if(uvBox){

        uvBox.innerHTML = uv;

    }

}

randomUV();

// ===============================
// AIR QUALITY DEMO
// ===============================

function airQuality(){

    const quality=[

        "Excellent",

        "Good",

        "Moderate",

        "Poor"

    ];

    let random=Math.floor(Math.random()*quality.length);

    const air=document.getElementById("airQuality");

    if(air){

        air.innerHTML=quality[random];

    }

}

airQuality();

// ===============================
// RANDOM WEATHER TIPS
// ===============================

const tips=[

"💧 Drink more water during hot weather.",

"🧥 Wear warm clothes in winter.",

"☔ Keep an umbrella with you.",

"🕶 Wear sunglasses on sunny days.",

"🌬 Strong wind expected today.",

"🚗 Drive carefully during rain."

];

function weatherTips(){

    const box=document.getElementById("tips");

    if(box){

        const random=Math.floor(Math.random()*tips.length);

        box.innerHTML=tips[random];

    }

}

weatherTips();

setInterval(weatherTips,15000);

// ===============================
// TEMPERATURE PROGRESS BAR
// ===============================

function updateProgress(temp){

    const progress=document.getElementById("tempProgress");

    if(progress){

        let value=Math.min(temp,50);

        progress.style.width=value*2+"%";

    }

}

// ===============================
// SAVE LAST CITY
// ===============================

function saveCity(city){

    localStorage.setItem("lastCity",city);

}

function loadCity(){

    const city=localStorage.getItem("lastCity");

    if(city){

        getWeather(city);

        getForecast(city);

    }

}

loadCity();

// ===============================
// SEARCH SAVE
// ===============================

searchBtn.addEventListener("click",()=>{

    const city=cityInput.value.trim();

    if(city!=""){

        saveCity(city);

    }

});

// ===============================
// BACKGROUND PARTICLES
// ===============================

function createParticles(){

    const container=document.body;

    for(let i=0;i<40;i++){

        let p=document.createElement("span");

        p.className="particle";

        p.style.left=Math.random()*100+"%";

        p.style.animationDuration=

        5+Math.random()*10+"s";

        p.style.opacity=Math.random();

        container.appendChild(p);

    }

}

createParticles();

// ===============================
// DIGITAL WEATHER STATUS
// ===============================

function statusColor(weather){

    const status=document.getElementById("description");

    if(!status) return;

    weather=weather.toLowerCase();

    if(weather.includes("clear")){

        status.style.color="#FFD700";

    }

    else if(weather.includes("cloud")){

        status.style.color="#ECEFF1";

    }

    else if(weather.includes("rain")){

        status.style.color="#4FC3F7";

    }

    else if(weather.includes("snow")){

        status.style.color="#FFFFFF";

    }

    else{

        status.style.color="#FF5252";

    }

}

// ===============================
// ANIMATED COUNTER
// ===============================

function counter(id,end){

    let start=0;

    const element=document.getElementById(id);

    if(!element) return;

    const timer=setInterval(()=>{

        start++;

        element.innerHTML=start;

        if(start>=end){

            clearInterval(timer);

        }

    },30);

}

// ===============================
// WEBSITE LOADER
// ===============================

window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    if(loader){

        setTimeout(()=>{

            loader.style.display="none";

        },1500);

    }

});

// ===============================
// COPY CURRENT WEATHER
// ===============================

function copyWeather(){

    const text=

`City : ${cityName.innerHTML}
Temperature : ${temperature.innerHTML}
Condition : ${description.innerHTML}`;

    navigator.clipboard.writeText(text);

    alert("Weather copied successfully!");

}

const copyBtn=document.getElementById("copyBtn");

if(copyBtn){

    copyBtn.addEventListener("click",copyWeather);

}

// ===============================
// SHARE WEATHER
// ===============================

const shareBtn=document.getElementById("shareBtn");

if(shareBtn){

shareBtn.addEventListener("click",()=>{

if(navigator.share){

navigator.share({

title:"Weather World",

text:

`${cityName.innerHTML} : ${temperature.innerHTML}`

});

}

});

}

// ===============================
// FINAL INITIALIZATION
// ===============================

window.onload=()=>{

    updateClock();

    liveDate();

    greeting();

    randomQuote();

    airQuality();

    randomUV();

    weatherTips();

};