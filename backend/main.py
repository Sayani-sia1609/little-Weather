
from fastapi import FastAPI
import httpx
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware
# Create our FastAPI application
app = FastAPI(
    title="Little Weather API",
    description="Backend for our weather application",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://little-weather-production.up.railway.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# First endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to Little Weather!",
        "status": "API is running"
    }

# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }

# City endpoint


@app.get("/city/{city_name}")
async def get_city_weather(city_name: str):
    async with httpx.AsyncClient() as client:
        geo_url="https://geocoding-api.open-meteo.com/v1/search"
        geo_params={
            "name": city_name,
            "count": 1,
            "language": "en",
            "format": "json"
        }
        geo_response = await client.get(geo_url, params=geo_params)
        if geo_response.status_code != 200: 
            raise HTTPException(status_code=geo_response.status_code, detail="Error fetching geocoding data")
        geo_data = geo_response.json()
        if not geo_data.get("results"):
            raise HTTPException(status_code=404, detail="City not found")

        geo_data = geo_response.json()
        results = geo_data.get("results", [])

        if not results:
            raise HTTPException(
                status_code=404,
                detail="City not found"
            )

        city = results[0]

        latitude = city["latitude"]
        longitude = city["longitude"]

        
        weather_url = "https://api.open-meteo.com/v1/forecast"

        weather_params = {
            "latitude": latitude,
            "longitude": longitude,
            "current": (
                "temperature_2m,"
                "relative_humidity_2m,"
                "apparent_temperature,"
                "weather_code,"
                "wind_speed_10m"
            ),
            "daily": (
                "weather_code,"
                "temperature_2m_max,"
                "temperature_2m_min"
            ),
            "timezone": "auto",
            "forecast_days": 5
        }

        weather_response = await client.get(
            weather_url,
            params=weather_params
        )

        if weather_response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail="Weather service unavailable"
            )

        weather_data = weather_response.json()

        
        return {
            "city": city["name"],
            "country": city.get("country"),
            "latitude": latitude,
            "longitude": longitude,
            "current_weather": weather_data["current"],
            "forecast": weather_data["daily"]
        }
