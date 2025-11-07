const input = document.querySelector('input');
const button = document.querySelector('button');
const errorMsg = document.querySelector('p.error_msg');
const city_name = document.querySelector('h2.city_name');
const weatherImg = document.querySelector('img.weather_img');
const temp = document.querySelector('p.temp');
const weatherDesc = document.querySelector('p.weather_description');
const feelsLike = document.querySelector('span.feels_like');
const pressure = document.querySelector('span.pressure');
const humidity = document.querySelector('span.humidity');
const windSpeed = document.querySelector('span.wind_speed');
const visibility = document.querySelector('span.visibility');
const clouds = document.querySelector('span.clouds');
const pollutionImg = document.querySelector('img.img_pollution');
const pollutionValue = document.querySelector('p.pollution_value');

const APIinfo = {
    link : 'https://api.openweathermap.org/data/2.5/weather?q=',
    key : '&appid=8ed6101799f7f9ddee4bccb32367eab9',
    units : '&units=metric',
    lang : '&lang=pl'
};

function getWeather (){
    clearWeatherData();

    APIcity = input.value;
    apiURL = `${APIinfo.link}${APIcity}${APIinfo.key}${APIinfo.units}${APIinfo.lang}`;
    console.log(apiURL);

    axios.get(apiURL).then((response) => {
        console.log(response.data);

        city_name.textContent = `${response.data.name}, ${response.data.sys.country}`;
        weatherImg.src = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`;
        temp.textContent  = `${Math.round(response.data.main.temp)}°C`;
        weatherDesc.textContent = `${response.data.weather[0].description}`;
        weatherDesc.classList.add('description_red');
        feelsLike.textContent = `${Math.round(response.data.main.feels_like)}°C`;
        pressure.textContent = `${response.data.main.pressure}hPa`;
        humidity.textContent = `${response.data.main.humidity}%`;
        windSpeed.textContent = `${Math.round((response.data.wind.speed) * 3.6)}km/h`;
        visibility.textContent = `${response.data.visibility / 1000}km`;
        clouds.textContent  = `${response.data.clouds.all}%`;

        apiPollutionURL = `http://api.openweathermap.org/data/2.5/air_pollution?lat=${response.data.coord.lat}&lon=${response.data.coord.lon}${APIinfo.key}`;
        axios.get(apiPollutionURL).then((pollutionresponse) => {
            console.log(pollutionresponse.data);
            pollutionValue.textContent = `${pollutionresponse.data.list[0].components.pm2_5}`;
            const pollutionValueNum = `${pollutionresponse.data.list[0].components.pm2_5}`;
            if(pollutionValueNum < 10){
                pollutionImg.style.backgroundColor = '#48ff00ff'
            }
            else if(pollutionValueNum >= 10 && pollutionValueNum < 25){
                pollutionImg.style.backgroundColor = '#c8ff00ff'
            }
            else if(pollutionValueNum >= 25 && pollutionValueNum < 50){
                pollutionImg.style.backgroundColor = '#ffea00ff'
            }
            else if(pollutionValueNum >= 50 && pollutionValueNum < 75){
                pollutionImg.style.backgroundColor = '#ffa200ff'
            } 
            else if(pollutionValueNum >= 75){
                pollutionImg.style.backgroundColor = '#ff2a00ff'
            };
        });

    }).catch((error) =>{
        console.log(error.response.data);
        errorMsg.textContent = `${error.response.data.message}`;
        weatherImg.src = '';
        pollutionImg.style.backgroundColor = 'transparent';
        weatherDesc.classList.remove('description_red');

    }).finally(() =>{
        input.value = '';
    })

};

function getWeatherByEnter(e){
    if (e.key === 'Enter'){
        getWeather();
    }
};

function clearWeatherData() {
    errorMsg.textContent = '';

    city_name.textContent = '';
    temp.textContent = '';
    weatherDesc.textContent = '';
    feelsLike.textContent = '';
    pressure.textContent = '';
    humidity.textContent = '';
    windSpeed.textContent = '';
    visibility.textContent = '';
    clouds.textContent = '';
    pollutionValue.textContent = '';
};

button.addEventListener('click', getWeather);
input.addEventListener('keypress', getWeatherByEnter);