import React, {useCallback, useEffect, useState} from 'react';
import axios from "axios";
import type {Border, CountryApi} from "../../types";
import Spinner from "../Spinner/Spinner.tsx";

interface Props {
    alpha3Code: string | null;
}

const FullInfoAboutCountry: React.FC<Props> = ({alpha3Code}) => {
    const [countryInfo, setCountryInfo] = useState<CountryApi | null>(null);
    const [name, setName] = useState<Border[]>([])
    const [loading, setLoading] = useState<boolean>(false);

    const fetchCountry = useCallback(async () => {
        if (!alpha3Code) return;

        const response = await axios<CountryApi>(`https://restcountries.com/v2/alpha/${alpha3Code}`);
        const countryInfo = response.data;
        setCountryInfo(countryInfo)


        const promises = countryInfo.borders.map(async border => {
            const {data: bordersName} = await axios<Border>(`https://restcountries.com/v2/alpha/${border}`);
            return {
                borders: bordersName.name,
            }

        })
        const fullInfo = await Promise.all(promises);
          setName(fullInfo)


    }, [alpha3Code]);


    useEffect(() => {
        try {
            setLoading(true);
            void fetchCountry()
        } catch (e) {
            console.log(e)
        } finally {
            setLoading(false);
        }
    }, [fetchCountry]);



    return (
        <>
            {loading && <Spinner/>}
            {countryInfo && !loading && (
                <div className='col-7 h-100 text-start'>
                    <div className='d-flex justify-content-between mb-5'>
                        <h1>  {countryInfo.name}</h1>
                        <img className='w-50 ms-5 ' alt={countryInfo.name} src={countryInfo.flag}/>
                    </div>
                    <p className='fs-4'><strong>Capital:</strong> {countryInfo.capital}</p>
                    <p className='fs-4'><strong>Population:</strong> {countryInfo.population}</p>
                    <p className='fs-4'><strong>Region:</strong> {countryInfo.subregion}</p>
                    <ul><strong>Borders:</strong>{name.map((b,index) =>{
                        return (
                            <ul key={index}>
                                <li>{b.borders}</li>
                            </ul>
                        )
                    })}</ul>
                </div>
            )}
        </>
    );
};

export default FullInfoAboutCountry;