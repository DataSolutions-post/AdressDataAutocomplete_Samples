import { useState } from "react";
import HierarchicalSearch from "./HierarchicalSearch";
import InlineSearch from "./InlineSearch";
import Validate from "./Validate";

export const API = import.meta.env.VITE_API_BASE_URL;

/**
 * Main entry point
 */
export default function App() {
    const [selectedMethod, setSelectedMethod] = useState(0);

    return (
        <div style={{ padding: "2rem", fontFamily: "Arial" }}>
            <h1>ADA Demo</h1>

            <select value={selectedMethod} onChange={(e) => setSelectedMethod(parseInt(e.target.value))} className="method-select">
                <option value={0}>Hierarchical search</option>
                <option value={1}>Inline search</option>
                <option value={2}>Validation</option>
            </select>

            {selectedMethod === 0 && <HierarchicalSearch />}
            {selectedMethod === 1 && <InlineSearch />}
            {selectedMethod === 2 && <Validate />}
        </div>
    );
}