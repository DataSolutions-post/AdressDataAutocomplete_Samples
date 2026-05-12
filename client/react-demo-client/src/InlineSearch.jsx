import { useState } from "react";
import { API } from './App';

/**
 * Inline search demo component
 */
export default function InlineSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [finalAddress, setFinalAddress] = useState(null);

    /**
     * Execute search
     * @param {string | number} value The value to be searched
     * @returns 
     */
    async function search(value) {
        setQuery(value);
        if (value.length < 3) return;

        const res = await fetch(`${API}/api/inline?query=${value}`);
        const data = await res.json();
        setResults(data.addresses || []);
    }

    return (
        <div className="autocomplete">
            <h2>Inline Search</h2>

            <input
                placeholder="Street, city or postcode (e.g. Graben 10 Wien)"
                value={query}
                onChange={(e) => {
                    search(e.target.value);
                    setFinalAddress(null);
                }}
            />

            {results.length > 0 && (
                <div className="autocomplete-list">
                    {results.map((r, i) => (
                        <div key={i} className="autocomplete-item" onClick={() => {
                            setFinalAddress(r);
                            setResults([])
                        }}>
                            <strong>{r.streetName} {r.houseNumber}</strong><br />
                            {r.postCode} {r.cityName}
                        </div>
                    ))}
                </div>
            )}

            {finalAddress && <pre>Your selected address: {JSON.stringify(finalAddress, null, 2)}</pre>}
        </div>
    );
}