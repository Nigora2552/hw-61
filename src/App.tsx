import './App.css'
import {useCallback, useEffect, useState} from "react";
import type { ICountry} from "./types";
import axios from "axios";
import Spinner from "./components/Spinner/Spinner.tsx";
import CountryName from "./components/CountryName/CountryName.tsx";
import FullInfoAboutCountry from "./components/FullInfoAboutCountry/FullInfoAboutCountry.tsx";

const App = () => {
    const [countries, setCountries] = useState<ICountry[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [post,setPost] = useState<string | null>(null);

        // console.log(countries)
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);

            const response = await axios<ICountry[]>('https://restcountries.com/v2/all?fields=alpha3Code,name');
            const countryApi = response.data;
            setCountries(countryApi);



        } catch (e) {
            console.log(e)
        } finally {
            setLoading(false)
        }
    }, []);

    useEffect(() => {
        void fetchData()
    }, [fetchData]);

    const hidden: React.CSSProperties = {
        overflowY: 'auto',
        textAlign: 'left',
        width: '35%',
        height: ' 887px',
        border: ' 2px solid #ccc',
        borderRadius: '7px',
        padding: '15px'
    };


return (
    <div className='w-100 row '>
        {!loading && countries.length === 0 && <Spinner/>}
        {countries.length > 0 &&
            <div style={hidden} className='col-5 me-5'>
                {countries.map(country => (
               <CountryName click={() => setPost(country.alpha3Code)} key={country.alpha3Code} country={country}/>
            ))}
        </div>
        }
        <FullInfoAboutCountry alpha3Code={post}/>
    </div>
)
}
;

export default App
