import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Route, RouterProvider, createRoutesFromElements } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import Home from './components/Home/Home';
import About from './components/About/About';
import Currency from './components/Weather/Weather.jsx';
import { fetchWeatherData } from './hooks/useWeatherData';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path='' element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="weather/" loader={fetchWeatherData} element={<Currency />}>
        <Route path=":city" element={<Currency />} />
      </Route>
      <Route path='*' element={Home} />
    </Route>
  )
);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
