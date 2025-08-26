import React, { useState, useEffect, useRef } from "react";
import WebFont from 'webfontloader';

const TextPanel = ({ canvas, activeObject }) => {

    const [fonts, setFonts] = useState([]);
    const [filteredFonts, setFilteredFonts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    //const [activeText, setActiveText] = useState(null);

    const activeText = activeObject?.type === "textbox" ? activeObject : null;

    useEffect(() => {
        if (!canvas) return;
        fetch("https://www.googleapis.com/webfonts/v1/webfonts?key=AIzaSyDKovWTMNi5N50yy5-UcWbf92ZxV_m6ZlY")
            .then((res) => res.json())
            .then((data) => {
                const fontsList = data.items.map((font) => font.family);
                setFonts(fontsList);
                setFilteredFonts(fontsList);
                WebFont.load({
                    google: { families: fontsList.slice(0, 1000) },
                });
            })
            .catch((err) => console.error("Error fetching fonts", err));
    }, [canvas]);

    useEffect(() => {
        if (searchTerm.trim() === "") {
            setFilteredFonts(fonts);
        } else {
            const results = fonts.filter((font) =>
                font.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredFonts(results);
        }
    }, [searchTerm, fonts]);

    const handleFontClick = (font) => {
        const active = canvas.getActiveObject();
        if (!active || (active.type !== "textbox" && active.type !== "i-text")) return;
        WebFont.load({
            google: { families: [font] },
            active: () => {
                active.set("fontFamily", font);
                canvas.requestRenderAll();
            },
            inactive: () => {
                console.error("Failed to load font:", font);
            }
        });
    };

    return (
        <>

            <div className="text-list-panel-admin">
                <input
                    type="text"
                    placeholder="Search fonts..."
                    className="search-bar"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ marginBottom: "10px", padding: "8px", width: "95%" }}
                />
                <div className="font-list-admin">
                    {filteredFonts.map((font, index) => (
                        <li
                            key={index}
                            onClick={() => handleFontClick(font)}
                            style={{
                                fontFamily: font,
                            }}
                        >
                            {font}
                        </li>
                    ))}

                </div>
            </div>

        </>
    );
};

export default TextPanel;
