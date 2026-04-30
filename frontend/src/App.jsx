import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios';
function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);


  const handleSearch = async () => {
  if (!city.trim()) return;

  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=fa1546e8d0e5ab80ad77d61066ebf019&units=metric`
    );  //receives data from backend

    console.log(res.data);
    setData(res.data);
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="flex items-center justify-center">
      <div>
        <h1 className="text-5xl">Weather App</h1>
        <input type="text" placeholder="search city" value={city} onChange={(e)=>setCity(e.target.value)}></input>
        <button type="submit" onClick={handleSearch}>Search</button>
        {data && (
          <div className="mt-4">
            <h2 className="text-2xl">{data.name}</h2>
            <p>Temp: {data.main.temp}°C</p>
            <p>{data.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
