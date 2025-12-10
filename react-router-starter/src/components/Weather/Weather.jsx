import React from 'react';
import { useParams, useLoaderData } from 'react-router-dom';
// import useWeatherData from '../../hooks/useWeatherData';

function Currency() {
    const param = useParams();
    console.log(param);

    // const data = useWeatherData(param.city);
    const data = useLoaderData();

    return (
        <div>
            <br />
            <h3>{`Weather for ${param.city ? ' : ' + param.city : 'no city added'}`}</h3>
            <h4>{data ? `Temperature: ${data.current?.temp_c}°C` : 'Loading...'}</h4>
        </div>
    )
}

export default Currency;