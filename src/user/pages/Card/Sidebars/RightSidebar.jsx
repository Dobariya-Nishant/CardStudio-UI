import React, { useState, useEffect } from 'react';
import WebFont from 'webfontloader';
import TextPanel from '../Panels/TextPanel';
import BackgroundPanel from '../Panels/BackgroundPanel';
import TemplatePanel from '../Panels/TemplatePanel';
import ElementsPanel from '../Panels/ElementsPanel';
import UploadPanel from '../Panels/UploadPanel';
import EditPanel from '../Panels/EditPanel';
import FilterPanel from '../Panels/FilterPanel';
import BorderPanel from '../Panels/BorderPanel';
import ColorPanel from '../Panels/ColorPanel';
import AnimationPanel from '../Panels/AnimationPanel';
import EffectPanel from '../Panels/EffectPanel';
import PositionPanel from '../Panels/PositionPanel';
import VideoGenerate from '../VideoPanels/VideoGenerate';


const RightSidebar = ({ activeSection, canvasRef,
    bringToFront, bringForward, sendBackward, sendToBack,
    alignObject, width, height, setWidth, setHeight, applySize
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [fontList, setFontList] = useState([]);
    const [filteredFonts, setFilteredFonts] = useState([]);
    const [selectedFont, setSelectedFont] = useState("Roboto");
    const [activeText, setActiveText] = useState(null);
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        fetch("https://www.googleapis.com/webfonts/v1/webfonts?key=AIzaSyDKovWTMNi5N50yy5-UcWbf92ZxV_m6ZlY")
            .then((res) => res.json())
            .then((data) => {
                const fonts = data.items.map((font) => font.family);
                setFontList(fonts);
                setFilteredFonts(fonts);
                WebFont.load({
                    google: { families: fonts.slice(0, 1000) },
                });
            })
            .catch((err) => console.error("Error fetching fonts", err));
    }, []);

    useEffect(() => {
        const results = fontList.filter((font) =>
            font.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredFonts(results);
    }, [searchTerm, fontList]);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         const active = canvasRef.current?.getActiveObject?.();
    //         if (active?.type === "i-text") {
    //             setActiveText(active);
    //         } else {
    //             setActiveText(null);
    //         }
    //     }, 500);

    //     return () => clearInterval(interval);
    // }, [canvasRef]);

    useEffect(() => {
        const interval = setInterval(() => {
            const active = canvasRef.current?.getActiveObject?.();
            if (active?.type === "i-text") {
                setActiveText(active);
                setActiveImage(null);
            } else if (active?.type === "image") {
                setActiveImage(active);
                setActiveText(null);
            } else {
                setActiveText(null);
                setActiveImage(null);
            }
        }, 500);
        return () => clearInterval(interval);
    }, [canvasRef]);

    useEffect(() => {
        const results = fontList.filter((font) =>
            font.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredFonts(results);
    }, [searchTerm]);

    switch (activeSection) {
        case 'template':
            return <TemplatePanel canvasRef={canvasRef} />;
        case 'elements':
            return <ElementsPanel canvasRef={canvasRef} />;
        case 'uploads':
            return <UploadPanel canvasRef={canvasRef} setActiveImage={setActiveImage} />;
        case 'text':
            return (
                <TextPanel
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filteredFonts={filteredFonts}
                    setSelectedFont={setSelectedFont}
                    canvasRef={canvasRef}
                    activeText={activeText}
                />
            );
        case 'background':
            return <BackgroundPanel canvasRef={canvasRef} />;
        case 'edit':
            return <EditPanel canvasRef={canvasRef} imageRef={activeImage} />;
        case 'filter':
            return <FilterPanel canvasRef={canvasRef} imageRef={activeImage} />;
        case 'border':
            return <BorderPanel canvasRef={canvasRef} imageRef={activeImage} />;
        case 'color':
            return <ColorPanel canvasRef={canvasRef} />;
        case 'animation':
            return <AnimationPanel canvasRef={canvasRef} />;
        case 'effect':
            return <EffectPanel canvasRef={canvasRef} />;
        case 'position':
            return <PositionPanel canvasRef={canvasRef}
                bringToFront={bringToFront}
                bringForward={bringForward}
                sendBackward={sendBackward}
                sendToBack={sendToBack}
                alignObject={alignObject}
                width={width}
                height={height}
                setWidth={setWidth}
                setHeight={setHeight}
                applySize={applySize}
            />;
            
        case 'video-generate':
            return <VideoGenerate />;
        default:
            return null;
    }
};

export default RightSidebar;

