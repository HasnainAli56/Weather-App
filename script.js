const API_KEY = 'c69c4ff84ea74d44a3340821251307';

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('locationInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            getWeather();
        }
    });
});

async function getWeather() {
    const cityName = document.getElementById('locationInput').value.trim();
    
    if (!cityName) {
        showMessage('Please enter a city name', 'error');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=yes`);
        const data = await response.json();
        
        if (data.error) {
            showMessage('City not found. Please try again.', 'error');
            return;
        }
        
        showWeather(data);
        
    } catch (error) {
        showMessage('Something went wrong. Please try again.', 'error');
    }
}

function showWeather(data) {
    const location = data.location;
    const weather = data.current;
    
    const weatherHTML = `
        <div class="weather-display">
            <div class="location-info">
                <h2>${location.name}</h2>
                <p>${location.country}</p>
            </div>
            
            <div class="temperature-section">
                <div class="temperature">${Math.round(weather.temp_c)}°C</div>
                <div class="condition">${weather.condition.text}</div>
                <div class="feels-like">Feels like ${Math.round(weather.feelslike_c)}°C</div>
            </div>
            
            <div class="weather-details">
                <div class="detail-item">
                    <i class="fas fa-tint"></i>
                    <h4>Humidity</h4>
                    <p>${weather.humidity}%</p>
                </div>
                
                <div class="detail-item">
                    <i class="fas fa-wind"></i>
                    <h4>Wind Speed</h4>
                    <p>${weather.wind_kph} km/h</p>
                </div>
                
                <div class="detail-item">
                    <i class="fas fa-eye"></i>
                    <h4>Visibility</h4>
                    <p>${weather.vis_km} km</p>
                </div>
                
                <div class="detail-item">
                    <i class="fas fa-compress-alt"></i>
                    <h4>Pressure</h4>
                    <p>${weather.pressure_mb} mb</p>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('weatherInfo').innerHTML = weatherHTML;
    hideLoading();
}

function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'block';
    document.getElementById('weatherInfo').style.display = 'none';
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.disabled = true;
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
    document.getElementById('weatherInfo').style.display = 'block';
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.disabled = false;
    searchBtn.innerHTML = '<i class="fas fa-search"></i>';
}

function showMessage(message, type) {
    let messageHTML = '';
    
    if (type === 'error') {
        messageHTML = `
            <div class="error">
                <i class="fas fa-exclamation-triangle"></i>
                ${message}
            </div>
        `;
    } else {
        messageHTML = `
            <div class="success">
                <i class="fas fa-check-circle"></i>
                ${message}
            </div>
        `;
    }
    
    document.getElementById('weatherInfo').innerHTML = messageHTML;
    hideLoading();
}