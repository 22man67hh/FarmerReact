import React, { useEffect, useState } from 'react'
import pic1 from "../../image/pic2.webp";
import globe from "../../image/globe-11.gif";
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../Config/api';

function HeroMain() {
  const images = [pic1];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [weatherData, setWeatherData] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchWeather = async (locationParam) => {
      try {
        setLoadingWeather(true);
        const response = await axios.get(`${API_URL}/weather`, {
          params: { location: locationParam }
        });
        setWeatherData(response.data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      } finally {
        setLoadingWeather(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeather(`${latitude},${longitude}`);
        },
        () => {
          console.warn("Location denied. Using Kathmandu as fallback.");
          fetchWeather("Kathmandu");
        }
      );
    } else {
      console.warn("Geolocation not supported. Using Kathmandu.");
      fetchWeather("Kathmandu");
    }
  }, []);

  return (
    <div className='relative w-full h-auto'>
      {/* Hero Image */}
      <img 
        src={images[currentIndex]} 
        alt="Farm landscape" 
        className='w-full h-[50vh] md:h-[80vh] object-cover transition-opacity duration-1000 ease-in-out' 
      />
      
      {/* Weather Card - Positioned top-right */}
      <div className='absolute top-4 right-4 w-full max-w-xs md:max-w-md'>
        {loadingWeather ? (
          <div className="bg-white/20 rounded-lg p-4 text-white text-center">
            Loading weather...
          </div>
        ) : weatherData && (
          <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 rounded-2xl shadow-xl p-4 text-white backdrop-blur-sm">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="text-lg font-bold">{weatherData.location.name}</h2>
                <p className="text-xs opacity-80">
                  {new Date(weatherData.location.localtime).toLocaleDateString("en-US", { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold">{weatherData.current.temp_c}°C</p>
                <p className="text-xs">{weatherData.current.condition.text}</p>
              </div>
            </div>

            {/* Current weather snapshot */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <img
                  src={`http:${weatherData.current.condition.icon}`}
                  alt={weatherData.current.condition.text}
                  className="w-10 h-10"
                />
                <div className="text-xs">
                  <p>Feels like {weatherData.current.feelslike_c}°C</p>
                  <p>Humidity: {weatherData.current.humidity}%</p>
                </div>
              </div>
              <div className="text-xs text-right">
                <p>Wind: {weatherData.current.wind_kph} km/h</p>
                <p>UV: {weatherData.current.uv}</p>
              </div>
            </div>

            {/* Hourly forecast (compact) */}
            <div className="flex overflow-x-auto gap-2 pb-1">
              {weatherData.forecast.forecastday[0].hour
                .filter((_, index) => index % 3 === 0) // Show every 3 hours
                .map((hour, index) => {
                  const time = new Date(hour.time);
                  return (
                    <div key={index} className="flex flex-col items-center text-xs">
                      <p>{time.getHours()}:00</p>
                      <img 
                        src={`http:${hour.condition.icon}`} 
                        alt="" 
                        className="w-8 h-8"
                      />
                      <p>{hour.temp_c}°</p>
                    </div>
                  );
                })
              }
            </div>
          </div>
        )}
      </div>

      {/* Main Hero Content - Centered */}
      <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center w-full px-4'>
        <div className='hidden bg-gray-700/50 backdrop-blur-sm sm:inline-block px-6 py-4 rounded-lg '>
          <div className='relative'>
            <h1 className='text-2xl md:text-4xl font-bold text-white mb-2'>
              Welcome to the Farmer Universe
            </h1>
            <div className='absolute -top-8 -right-8 w-16 h-16'>
              <img src={globe} alt="Globe animation" className='w-full h-full' />
            </div>
          </div>
          
          <p className="mt-4 text-white text-lg md:text-xl">
            From crop prediction to vehicle booking — everything a modern farmer needs.
          </p>
          
          <div className="mt-8 space-x-4">
            <Link 
              to="account/register" 
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded font-semibold inline-block"
            >
              Get Started
            </Link>
            <Link 
              to="/services" 
              className="bg-white text-green-700 hover:bg-green-800 px-6 py-3 rounded font-semibold inline-block"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroMain