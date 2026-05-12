/**
 * Autocomplete box for hierarchical search
 * 
 * @param results The items to be displayed
 * @param itemRenderer Text to be displayed
 * @param onClick On item click event handler
 * @returns 
 */
export default function HierarchicalAutocomplete({ results, itemRenderer, onClick }) {
    return (
        <>
            {results.length > 0
                ?
                <div className="autocomplete-list">
                    {results.map((p) => (
                        <div
                            key={p.filterId || p.pac}
                            className="autocomplete-item"
                            onClick={() => {
                                onClick(p);
                            }}
                        >
                            {itemRenderer(p)}
                        </div>
                    ))}
                </div>

                :
                <></>
            }
        </>
    )
}