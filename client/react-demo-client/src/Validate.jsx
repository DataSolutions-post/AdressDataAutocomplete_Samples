import { useState } from "react";
import { API } from './App';

/**
 * Validation demo component
 */
export default function ValidateSearch() {
    const [form, setForm] = useState({
        postCode: "",
        cityName: "",
        streetName: "",
        houseNumber: ""
    });

    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    /**
     * Execute validation
     */
    async function validate() {
        setResult(null);
        setError(null);

        const res = await fetch(`${API}/api/validate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        if (res.ok) {
            const data = await res.json();
            setResult(data.addresses?.[0] || null);
        } else {
            setError(`Validation error: ${res.statusText}`);
        }
    }

    return (
        <div className="validate-form">
            <h2>Validate Address</h2>

            <input placeholder="Post code"
                onChange={(e) => setForm({ ...form, postCode: e.target.value })}
            />
            <input placeholder="City"
                onChange={(e) => setForm({ ...form, cityName: e.target.value })}
            />
            <input placeholder="Street"
                onChange={(e) => setForm({ ...form, streetName: e.target.value })}
            />
            <input placeholder="House number"
                onChange={(e) => setForm({ ...form, houseNumber: e.target.value })}
            />

            <button onClick={validate}>Validate</button>

            {result && (
                <p>
                    ✅ {result.postCode} {result.cityName},{" "}
                    {result.streetName} {result.houseNumber}, PAC: {result.pac}

                    {result && <pre>Address details: {JSON.stringify(result, null, 2)}</pre>}
                </p>
            )}
            {error && <p style={{ color: "red" }}>❌ {error}</p>}
        </div>
    );
}