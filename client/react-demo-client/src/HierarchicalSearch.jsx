import { useState } from "react";
import HierarchicalAutocomplete from "./HierarchicalAutocomplete";
import { API } from './App';

/**
 * Hierarchical search demo component
 */
export default function HierarchicalSearch() {
    const [postCode, setPostCode] = useState("");
    const [postResults, setPostCodeResults] = useState([]);
    const [city, setCity] = useState("");
    const [cityResults, setCityResults] = useState([]);
    const [street, setStreet] = useState("");
    const [streetResults, setStreetResults] = useState([]);
    const [house, setHouse] = useState("");
    const [houseResults, setHouseResults] = useState([]);
    const [filterId, setFilterId] = useState(null);
    const [finalAddress, setFinalAddress] = useState(null);

    /**
     * Generic load data function
     * 
     * @param {string} url Relative url to be called
     * @param {function} setData The setState-function
     */
    async function loadData(url, setData) {
        try {
            const res = await fetch(`${API}${url}`);
            const data = await res.json();
            setData(data.addresses || []);
        } catch (e) {
            console.error(e);
        }
    }

    /**
     * Fetch post codes
     * 
     * @param {number} value Search value
     * @returns 
     */
    async function loadPostCodes(value) {
        setPostCode(value);
        if (value.length < 1) return;

        loadData(`/api/postcode?postCode=${value}`, setPostCodeResults);
    }

    /**
     * Fetch cities
     * 
     * @param {string} value Search value
     * @returns 
     */
    async function loadCities(value) {
        setCity(value);
        if (value.length < 1) return;

        loadData(`/api/city?postCode=${postCode || 0}&city=${value}`, setCityResults);
    }

    /**
     * Fetch street names
     * 
     * @param {string} value Search value
     * @param {number} fId Filter id
     * @returns 
     */
    async function loadStreets(value, fId) {
        setStreet(value);
        if (value.length < 1) return;

        loadData(`/api/street?streetName=${value}&filterId=${fId}`, setStreetResults);
    }

    /**
     * Fetch house numbers
     * 
     * @param {string} value Search value
     * @param {number} fId Filter id
     * @returns 
     */
    async function loadHouseNumbers(value, fId) {
        setHouse(value);
        if (value.length < 1) return;

        loadData(`/api/housenumber?houseNumber=${value}&filterId=${fId}`, setHouseResults);
    }

    return (
        <div className="autocomplete">
            <h2>Hierarchical Search</h2>

            <div className="autocomplete-group">
                <input
                    type="number"
                    placeholder="Post code (e.g. 1010)"
                    value={postCode}
                    onChange={(e) => loadPostCodes(e.target.value)}
                />
                <HierarchicalAutocomplete
                    results={postResults}
                    itemRenderer={(p) => <>{p.postCode} {p.cityName}</>}
                    onClick={(p) => {
                        setPostCode(p.postCode);
                        setCity(p.cityName);
                        setFilterId(p.filterId);
                        setPostCodeResults([]);
                        setCityResults([]);
                    }}
                />
            </div>

            <div className="autocomplete-group">
                <input
                    placeholder="City (e.g. Wien)"
                    value={city}
                    onChange={(e) => loadCities(e.target.value)}
                />
                <HierarchicalAutocomplete
                    results={cityResults}
                    itemRenderer={(c) => <>{c.postCode} {c.cityName}</>}
                    onClick={(c) => {
                        setPostCode(c.postCode);
                        setCity(c.cityName);
                        setFilterId(c.filterId);
                        setPostCodeResults([]);
                        setCityResults([]);
                    }}
                />
            </div>

            <div className="autocomplete-group">
                <input
                    placeholder="Street"
                    value={street}
                    onChange={(e) => loadStreets(e.target.value, filterId)}
                />
                <HierarchicalAutocomplete
                    results={streetResults}
                    itemRenderer={(s) => s.streetName}
                    onClick={(s) => {
                        setStreet(s.streetName)
                        setFilterId(s.filterId);
                        setStreetResults([])
                    }}
                />

            </div>

            <div className="autocomplete-group">
                <input
                    placeholder="House number"
                    value={house}
                    onChange={(e) => loadHouseNumbers(e.target.value, filterId)}
                />
                <HierarchicalAutocomplete
                    results={houseResults}
                    itemRenderer={(h) => <>{h.postCode} {h.cityName}, {h.streetName} {h.houseNumber}, PAC: {h.pac}</>}
                    onClick={(adr) => {
                        setFinalAddress(adr);
                        setHouseResults([]);
                    }}
                />
            </div>

            {finalAddress && <pre>Your selected address: {JSON.stringify(finalAddress, null, 2)}</pre>}
        </div>
    );
}
