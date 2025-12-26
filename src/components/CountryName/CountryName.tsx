import React from 'react';
import type {ICountry} from "../../types";

interface Props {
    click: React.MouseEventHandler;
    country: ICountry;
}

const CountryName:React.FC<Props> = ({country,click}) => {
    return (
        <p
            className="nav-link"
            onClick={click}>{country.name}</p>
    );
};

export default CountryName;