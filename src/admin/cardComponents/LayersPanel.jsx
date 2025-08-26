import React from "react";

const LayersPanel = () => {
    return (
        <aside className="layers-panel">
            <button className="layer-header">Layers</button>
            <div className="layer-items">
                {[
                    "Your Present", "Amanda's Birthday", "15 May",
                    "@Garden Palace", "Special Performance", "Footer text",
                ].map((layer, i) => (
                    <div key={i} className="layer-item">{layer}</div>
                ))}
            </div>
        </aside>
    );
};

export default LayersPanel;


