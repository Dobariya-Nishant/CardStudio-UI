
import WebFont from 'webfontloader';
import adImage from "../../../../assets/GreetingCard/ad-image.png"

const TextPanel = ({ searchTerm, setSearchTerm, filteredFonts, setSelectedFont, canvasRef, activeText }) => {
    const handleFontClick = (font) => {
        setSelectedFont(font);
        WebFont.load({
            google: {
                families: [font],
            },
            active: () => {
                if (activeText) {
                    canvasRef.current.changeFont(font);
                }
            }
        });
    };

    return (
        <div className="text-section">
            <div className="ad-section">
                <h3>Google and Activatree ads</h3>
                <img src={adImage} alt="Ad" className="ad-image" />
            </div>
            <input
                type="text"
                placeholder="Search fonts..."
                className="search-bar"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ marginBottom: "10px", padding: "8px", width: "95%" }}
            />
            <ul className="font-list">
                {filteredFonts.map((font, index) => (
                    <li
                        key={index}
                        onClick={() => handleFontClick(font)}
                        style={{ fontFamily: font }}
                    >
                        {font}
                    </li>
                    // <li
                    //     key={index}
                    //     onClick={() => {
                    //         setSelectedFont(font);
                    //         WebFont.load({
                    //             google: {
                    //                 families: [font],
                    //             },
                    //             active: () => {
                    //                 if (activeText) {
                    //                     canvasRef.current.changeFont(font);
                    //                 }
                    //             }
                    //         });
                    //     }}
                    //     style={{ fontFamily: font }}
                    // >
                    //     {font}
                    // </li>
                ))}

            </ul>
        </div>
        // <div className="text-section">
        //     <input
        //         type="text"
        //         placeholder="Search fonts."
        //         className="search-bar"
        //         value={searchTerm}
        //         onChange={(e) => setSearchTerm(e.target.value)}
        //         style={{ marginBottom: "10px", padding: "8px", width: "95%" }}
        //     />
        //     <ul className="font-list">
        //         {filteredFonts.map((font, index) => (
        //             <li key={index} onClick={() => handleFontClick(font)} style={{ fontFamily: font }}>
        //                 {font}
        //             </li>
        //         ))}
        //     </ul>
        // </div>
    );
};

export default TextPanel;
