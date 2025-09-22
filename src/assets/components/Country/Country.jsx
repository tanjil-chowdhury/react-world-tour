import React, { useState } from 'react';
import './Country.css'
const Country = ({ country , handleVisitedCountries}) => {

    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        // if (visited) {
        //     setVisited(false)
        // }
        // else {
        //     setVisited(true);
        // }
        setVisited(!visited);
        handleVisitedCountries();
    };

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>name: {country.name.common}</h3>
            <p>populatnion: {country.population.population}</p>
            <p>area : {country.area.area}  {country.area.area > 30000 ? ' Big Country' : " Small Country"}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        </div>
    );
};

export default Country;