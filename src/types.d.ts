export  interface ICountry {
    // id: string;
    alpha3Code: string;
    name: string;
}
export interface CountryApi {
    alpha3Code: string;
    name: string;
    flag: string;
    capital: string;
    population: string;
    subregion: string;
    borders: string[];
}
export interface Border {
    borders: string[];
}