import { useEffect, useState } from "react";

export default function useWeatherData(city = 'paris') {
    const [data, setData] = useState(null);

    useEffect(() => {
        const data = fetch(` http://api.weatherapi.com/v1/current.json?q=${city}&key=ea1f67d7b1554a048b992915251012`)
            .then(res => res.json())
            .then(data => setData(data))
    }, [city]);

    return data;
}

export async function fetchWeatherData(city = 'paris') {
    const data = await fetch(` http://api.weatherapi.com/v1/current.json?q=${city}&key=ea1f67d7b1554a048b992915251012`).then(res => res.json());
    return data;
}