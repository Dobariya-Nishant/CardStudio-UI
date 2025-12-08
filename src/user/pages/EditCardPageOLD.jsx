import React, { useState, useEffect, useContext, useRef } from 'react';
import { Link } from "react-router-dom";
import NavbarCard from './NavbarCard';
import './EditCardPage.css';
import WebFont from "webfontloader";
import Canvass from './Canvass';
import { Shadow, Group, IText, Canvas } from 'fabric';

import Templates from "../../assets/GreetingCard/Templates.png"
import Elements from "../../assets/GreetingCard/Elements.png"
import Uploads from "../../assets/GreetingCard/Uploads.png"
import Text1 from "../../assets/GreetingCard/Text.png"
import Draw from "../../assets/GreetingCard/Draw.png"
import Project from "../../assets/GreetingCard/Project.png"
import Background from "../../assets/GreetingCard/Background.png"
import Bcard1 from "../../assets/GreetingCard/blankbg.jpg"
import Bcard2 from "../../assets/GreetingCard/Bcard2.png"
import R1 from "../../assets/GreetingCard/R1.png"
import R2 from "../../assets/GreetingCard/R2.png"
import A1 from "../../assets/GreetingCard/A1.png"
import A2 from "../../assets/GreetingCard/A2.png"
import A3 from "../../assets/GreetingCard/A3.png"
import A4 from "../../assets/GreetingCard/A4.png"
import editpicture from "../../assets/GreetingCard/editpicture.png"
import filter from "../../assets/GreetingCard/filter.png"
import border from "../../assets/GreetingCard/border.png"
import Crop from "../../assets/GreetingCard/Crop.png"
import Filp from "../../assets/GreetingCard/Filp.png"
import BGRemove from "../../assets/GreetingCard/BGRemove.png"
import Transparency from "../../assets/GreetingCard/Transparency.png"
import Animation from "../../assets/GreetingCard/animation.png"
import Duplicate from "../../assets/GreetingCard/Duplicate.png"
import lock from "../../assets/GreetingCard/lock.png"
import Delete from "../../assets/GreetingCard/Delete.png"
import Vector from "../../assets/GreetingCard/Vector.png"
import Shadows from "../../assets/GreetingCard/Shadows.png"
import Duotone from "../../assets/GreetingCard/Duotone.png"
import Blur from "../../assets/GreetingCard/Blur.png"
import AutoFocus from "../../assets/GreetingCard/AutoFocus.png"
import FaceRetouch from "../../assets/GreetingCard/FaceRetouch.png"
import None from "../../assets/GreetingCard/None.png"
import filterdropdown from "../../assets/GreetingCard/filterdropdown.png"
import bordernone from "../../assets/GreetingCard/bordernone.png"
import solid from "../../assets/GreetingCard/solid.png"
import twodashed from "../../assets/GreetingCard/twodashed.png"
import threedashed from "../../assets/GreetingCard/threedashed.png"
import dotted from "../../assets/GreetingCard/dotted.png"
import bringToFrontIcon from "../../assets/GreetingCard/bringToFrontIcon.png"
import bringForwardIcon from "../../assets/GreetingCard/bringForwardIcon.png"
import sendBackwardIcon from "../../assets/GreetingCard/sendBackwardIcon.png"
import sendToBackIcon from "../../assets/GreetingCard/sendToBackIcon.png"
import topIcon from "../../assets/GreetingCard/topIcon.png"
import leftIcon from "../../assets/GreetingCard/leftIcon.png"
import middleIcon from "../../assets/GreetingCard/middleIcon.png"
import centerIcon from "../../assets/GreetingCard/centerIcon.png"
import bottomIcon from "../../assets/GreetingCard/bottomIcon.png"
import rightIcon from "../../assets/GreetingCard/rightIcon.png"


const EditCardPage = () => {
    const [activeSection, setActiveSection] = useState("template");
    const [showFlipPopup, setShowFlipPopup] = useState(false);
    const [showTransparencyPopup, setShowTransparencyPopup] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [opacity, setOpacity] = useState(100);

    const [fontList, setFontList] = useState([]);
    const [selectedFont, setSelectedFont] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredFonts = fontList.filter((font) =>
        font.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        fetch("https://www.googleapis.com/webfonts/v1/webfonts?key=AIzaSyDKovWTMNi5N50yy5-UcWbf92ZxV_m6ZlY")
            .then((res) => res.json())
            .then((data) => {
                const fonts = data.items.map((font) => font.family);
                setFontList(fonts);
                WebFont.load({
                    google: {
                        families: fonts.slice(0, 900),
                    },
                });
            })
            .catch((err) => console.error("Error fetching fonts", err));
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            const active = canvasRef.current?.getActiveObject?.();
            if (active?.type === "i-text") {
                setActiveText(active);
            } else {
                setActiveText(null);
            }
        }, 500);

        return () => clearInterval(interval);
    }, []);

    WebFont.load({
        google: {
            families: ["Sacramento"]
        },
    });

    const [activeText, setActiveText] = useState(null);
    const canvasRef = useRef(null);
    const [canvas, setCanvas] = useState(null);
    const [fontSize, setFontSize] = useState(20);

    const handleChangeFont = (fontName) => {
        canvasRef.current?.changeFont(fontName);
    };

    const addText = () => {
        if (canvasRef.current) {
            canvasRef.current.addTextToCanvas();
        }
    };
    const handleFontSize = (change) => {
        const newSize = fontSize + change;
        setFontSize(newSize);
        canvasRef.current?.updateFontSize(change);
    };

    const handleColorChange = (color) => {
        if (canvasRef.current) {
            canvasRef.current.changeColor(color);
        }
    };

    const colorPalette = [
        "#000000", "#1c1c1c", "#3c3c3c", "#606060", "#808080", "#a0a0a0", "#c0c0c0", "#e0e0e0",
        "#f44336", "#ff5722", "#ff9800", "#ffeb3b", "#4caf50", "#03a9f4", "#673ab7", "#f48fb1",
        "#f8bbd0", "#fce4ec", "#ffe0b2", "#fff9c4", "#dcedc8", "#b3e5fc", "#d1c4e9", "#f3e5f5",
        "#f06292", "#ff7043", "#ffca28", "#c5e1a5", "#80cbc4", "#90caf9", "#ce93d8", "#f50057",
        "#d32f2f", "#8d6e63", "#d4af37", "#4caf50", "#1976d2", "#512da8", "#ec407a", "#bf360c",
        "#6d4c41", "#ffeb3b", "#388e3c", "#1565c0", "#4527a0", "#c2185b", "#4e342e", "#fbc02d",
        "#1b5e20", "#0d47a1", "#311b92", "#880e4f", "#5d4037", "#fdd835", "#2e7d32", "#1a237e",
        "#4a148c", "#ad1457", "#3e2723", "#ffee58", "#1b5e20", "#0d47a1", "#4a148c", "#6a1b9a"
    ];

    const handleToggleStyle = (style) => {
        canvasRef.current?.toggleStyle(style);
    };

    const handleToggleCase = () => {
        canvasRef.current?.toggleCase();
    };

    const handleCycleTextAlign = () => {
        canvasRef.current?.cycleTextAlign();
    };

    const handleToggleSpacing = () => {
        canvasRef.current?.toggleSpacing();
    };

    const handleSetOpacity = (value) => {
        const val = parseInt(value);
        canvasRef.current?.setOpacity(val / 100);
    };

    const animationOptions = [
        { label: "None", style: "none" },
        { label: "Typewriter", style: "typewriter" },
        { label: "Ascend", style: "ascend" },
        { label: "Shift", style: "shift" },
        { label: "Merge", style: "merge" },
        { label: "Block", style: "block" },
        { label: "Burst", style: "burst" },
        { label: "Bounce", style: "bounce" },
        { label: "Roll", style: "roll" },
        { label: "Skate", style: "skate" },
        { label: "Spread", style: "spread" },
        { label: "Clarify", style: "clarify" },
    ];

    const handleAnimationClick = (style) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === "i-text") {
            activeObject.set("animationStyle", style);
            applyTextAnimation(activeObject, style);
        }
    };

    const applyTextAnimation = (textObject, style) => {
        if (!textObject) return;

        const canvas = textObject.canvas;
        switch (style) {
            case "bounce":
                bounceAnimation(textObject);
                break;
            case "roll":
                rollAnimation(textObject);
                break;
            case "typewriter":
                typewriterAnimation(textObject);
                break;
            case "ascend":
                ascendAnimation(textObject);
                break;
            case "shift":
                shiftAnimation(textObject);
                break;
            case "merge":
                mergeAnimation(textObject);
                break;
            case "block":
                blockAnimation(textObject);
                break;
            case "burst":
                burstAnimation(textObject);
                break;
            case "skate":
                skateAnimation(textObject);
                break;
            case "spread":
                spreadAnimation(textObject);
                break;
            case "clarify":
                clarifyAnimation(textObject);
                break;
            default:
                textObject.animate('top', textObject.top, {
                    duration: 0,
                    onChange: canvas.renderAll.bind(canvas)
                });
                break;
        }
    };

    const linear = (t) => t;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInCubic = (t) => t * t * t;

    function typewriterAnimation(object) {
        if (!object) return;

        const fullText = object.text;
        const canvas = object.canvas;
        let i = 0;

        object.set("text", "");
        canvas?.renderAll();

        const interval = setInterval(() => {
            if (i < fullText.length) {
                object.set("text", object.text + fullText[i]);
                canvas?.renderAll();
                i++;
            } else {
                clearInterval(interval);
            }
        }, 60);
    }

    function ascendAnimation(object) {
        if (!object) return;

        const originalTop = object.top;
        const offset = 40;
        const duration = 600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            object.top = originalTop - offset * (1 - eased);
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else object.top = originalTop;
        }
        requestAnimationFrame(animate);
    }

    function shiftAnimation(object) {
        if (!object) return;

        const originalLeft = object.left;
        const distance = 50;
        const duration = 600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeInOutQuad(progress);
            object.left = originalLeft + distance * (1 - eased);
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else object.left = originalLeft;
        }
        requestAnimationFrame(animate);
    }

    function mergeAnimation(object) {
        if (!object) return;

        const originalScale = object.scaleX || 1;
        object.scaleX = 0;
        object.scaleY = 0;

        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            object.scaleX = originalScale * eased;
            object.scaleY = originalScale * eased;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    function blockAnimation(object) {
        if (!object) return;

        object.opacity = 0;
        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            object.opacity = progress;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    function burstAnimation(object) {
        if (!object) return;

        const originalScale = object.scaleX || 1;
        const duration = 400;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const scale = 1 + 0.5 * Math.sin(progress * Math.PI);
            object.scaleX = originalScale * scale;
            object.scaleY = originalScale * scale;
            object.canvas?.renderAll();

            if (progress < 1) requestAnimationFrame(animate);
            else {
                object.scaleX = originalScale;
                object.scaleY = originalScale;
            }
        }

        requestAnimationFrame(animate);
    }

    function skateAnimation(object) {
        if (!object) return;

        const originalLeft = object.left;
        const originalAngle = object.angle || 0;
        const distance = 60;
        const rotate = 15;
        const duration = 600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            object.left = originalLeft + distance * eased;
            object.angle = originalAngle + rotate * eased;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else {
                object.left = originalLeft;
                object.angle = originalAngle;
            }
        }

        requestAnimationFrame(animate);
    }

    function spreadAnimation(object) {
        if (!object) return;

        const originalScale = object.scaleX || 1;
        const scaleUp = originalScale * 1.3;
        const duration = 300;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            const scale = originalScale + (scaleUp - originalScale) * (1 - Math.abs(0.5 - eased) * 2);
            object.scaleX = scale;
            object.scaleY = scale;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else {
                object.scaleX = originalScale;
                object.scaleY = originalScale;
            }
        }

        requestAnimationFrame(animate);
    }

    function clarifyAnimation(object) {
        if (!object) return;

        const originalTop = object.top;
        object.opacity = 0;
        const offset = 20;
        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            object.opacity = progress;
            object.top = originalTop - offset * (1 - progress);
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else object.top = originalTop;
        }

        requestAnimationFrame(animate);
    }

    function bounceAnimation(object) {
        if (!object) return;

        const originalTop = object.top;
        const amplitude = 20;
        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const elapsed = time - startTime;
            const progress = elapsed / duration;

            if (progress < 1) {
                object.top = originalTop - amplitude * Math.sin(progress * Math.PI);
                object.canvas?.renderAll();
                requestAnimationFrame(animate);
            } else {
                object.top = originalTop;
                object.canvas?.renderAll();
            }
        }

        requestAnimationFrame(animate);
    }


    const easeInOutQuad = (t) => {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    };
    function rollAnimation(object) {
        if (!object) return;

        const startAngle = object.angle || 0;
        const endAngle = startAngle + 360;
        const duration = 1000;
        const startTime = performance.now();

        function animate(time) {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeInOutQuad(progress);

            object.angle = startAngle + (endAngle - startAngle) * easedProgress;
            object.canvas?.renderAll();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    }

    const [selectedEffect, setSelectedEffect] = useState("none");
    const textEffects = [
        { label: "None", style: "none", preview: "" },
        { label: "Shadow", style: "shadow", preview: "AB" },
        { label: "Lift", style: "lift", preview: "AB" },
        { label: "Hollow", style: "hollow", preview: "AB" },
        { label: "Splice", style: "splice", preview: "AB" },
        { label: "Outline", style: "outline", preview: "AB" },
        { label: "Echo", style: "echo", preview: "AB" },
        { label: "Glitch", style: "glitch", preview: "AB" },
        { label: "Neon", style: "neon", preview: "AB" },
        { label: "Background", style: "background", preview: "ABC" },
        // { label: "Curve", style: "curve", preview: "ABCD" },
    ];

    const handleTextEffectClick = (style) => {
        setSelectedEffect(style);
        applyTextEffectToActiveText(style);
    };

    const applyTextEffectToActiveText = (style) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const activeObject = canvasRef.current?.getActiveObject?.();
        if (activeObject && activeObject.type === "i-text") {
            switch (style) {
                case "none":
                    activeObject.set({
                        shadow: null,
                        stroke: null,
                        fill: "#000",
                        textBackgroundColor: "",
                        strokeWidth: 0,
                        fontStyle: "normal",
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "shadow":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "rgba(0,0,0,0.5)",
                            blur: 5,
                            offsetX: 2,
                            offsetY: 2,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "lift":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "#999",
                            blur: 0,
                            offsetX: 1,
                            offsetY: 1,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "hollow":
                    activeObject.set({
                        stroke: "#000",
                        strokeWidth: 1,
                        fill: "transparent",
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "splice":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "#fff",
                            blur: 0,
                            offsetX: 1,
                            offsetY: 1,
                        }),
                        stroke: "#000",
                        strokeWidth: 1,
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "outline":
                    activeObject.set({
                        stroke: "#000",
                        strokeWidth: 2,
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "echo":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "#666",
                            blur: 0,
                            offsetX: 3,
                            offsetY: 3,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "glitch":
                    activeObject.set({
                        fill: "magenta",
                        shadow: new Shadow({
                            color: "blue",
                            blur: 0,
                            offsetX: -2,
                            offsetY: 0,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "neon":
                    activeObject.set({
                        fill: "#f0f",
                        shadow: new Shadow({
                            color: "#f0f",
                            blur: 10,
                            offsetX: 0,
                            offsetY: 0,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "background":
                    activeObject.set({
                        textBackgroundColor: "#ccc",
                    });
                    activeObject.canvas.renderAll();
                    break;
                // case "curve":
                //     createCurvedTextGroup(canvas, activeObject);
                //     break;
                default:
                    break;
            }
            //activeObject.canvas.renderAll();
        }
    };

    // const createCurvedTextGroup = (canvas, activeObject) => {
    //     if (!canvas || typeof canvas.remove !== "function") {
    //         console.error("Invalid canvas.");
    //         return;
    //     }
    //     if (!activeObject || activeObject.type !== "i-text") {
    //         console.error("Invalid active object.");
    //         return;
    //     }

    //     const text = activeObject.text;
    //     const radius = 150;
    //     const spacingAngle = Math.PI / (text.length + 1);
    //     const centerX = activeObject.left;
    //     const centerY = activeObject.top;
    //     canvas.remove(activeObject);
    //     const chars = [];
    //     for (let i = 0; i < text.length; i++) {
    //         const char = new IText(text[i], {
    //             fontSize: activeObject.fontSize,
    //             fontFamily: activeObject.fontFamily,
    //             fill: activeObject.fill || "#000",
    //             originX: "center",
    //             originY: "center",
    //             selectable: false,
    //         });
    //         const angle = -Math.PI / 2 + spacingAngle * (i + 1);
    //         char.left = centerX + radius * Math.cos(angle);
    //         char.top = centerY + radius * Math.sin(angle);
    //         char.angle = (angle * 180) / Math.PI + 90;
    //         chars.push(char);
    //     }

    //     const group = new Group(chars, {
    //         left: centerX,
    //         top: centerY,
    //         originX: "center",
    //         originY: "center",
    //     });

    //     canvas.add(group);
    //     canvas.setActiveObject(group);
    //     canvas.renderAll();
    // };

    // const applyTextEffectToActiveText = (style) => {
    //     const canvas = canvasRef.current;
    //     if (!canvas) {
    //         console.error("Canvas not initialized!");
    //         return;
    //     }
    //     const activeObject = canvas.getActiveObject();
    //     if (!activeObject) {
    //         console.error("No active object selected");
    //         return;
    //     }

    //     if (style === "curve") {
    //         // Agar active object group hai matlab pehle se curve applied hai, dobara na karein
    //         if (activeObject.type === "group") {
    //             console.log("Curve already applied");
    //             return;
    //         }
    //         if (activeObject.type === "i-text") {
    //             createCurvedTextGroup(canvas, activeObject);
    //             return;
    //         }
    //         console.error("Curve style can only be applied on i-text");
    //         return;
    //     }

    //     if (activeObject.type === "i-text") {
    //         switch (style) {
    //             case "none":
    //                 activeObject.set({
    //                     shadow: null,
    //                     stroke: null,
    //                     fill: "#000",
    //                     textBackgroundColor: "",
    //                     strokeWidth: 0,
    //                     fontStyle: "normal",
    //                 });
    //                 break;
    //             case "shadow":
    //                 activeObject.set({
    //                     shadow: new Shadow({
    //                         color: "rgba(0,0,0,0.5)",
    //                         blur: 5,
    //                         offsetX: 2,
    //                         offsetY: 2,
    //                     }),
    //                 });
    //                 break;
    //             case "lift":
    //                 activeObject.set({
    //                     shadow: new Shadow({
    //                         color: "#999",
    //                         blur: 0,
    //                         offsetX: 1,
    //                         offsetY: 1,
    //                     }),
    //                 });
    //                 break;
    //             case "hollow":
    //                 activeObject.set({
    //                     stroke: "#000",
    //                     strokeWidth: 1,
    //                     fill: "transparent",
    //                 });
    //                 break;
    //             case "splice":
    //                 activeObject.set({
    //                     shadow: new Shadow({
    //                         color: "#fff",
    //                         blur: 0,
    //                         offsetX: 1,
    //                         offsetY: 1,
    //                     }),
    //                     stroke: "#000",
    //                     strokeWidth: 1,
    //                 });
    //                 break;
    //             case "outline":
    //                 activeObject.set({
    //                     stroke: "#000",
    //                     strokeWidth: 2,
    //                 });
    //                 break;
    //             case "echo":
    //                 activeObject.set({
    //                     shadow: new Shadow({
    //                         color: "#666",
    //                         blur: 0,
    //                         offsetX: 3,
    //                         offsetY: 3,
    //                     }),
    //                 });
    //                 break;
    //             case "glitch":
    //                 activeObject.set({
    //                     fill: "magenta",
    //                     shadow: new Shadow({
    //                         color: "blue",
    //                         blur: 0,
    //                         offsetX: -2,
    //                         offsetY: 0,
    //                     }),
    //                 });
    //                 break;
    //             case "neon":
    //                 activeObject.set({
    //                     fill: "#f0f",
    //                     shadow: new Shadow({
    //                         color: "#f0f",
    //                         blur: 10,
    //                         offsetX: 0,
    //                         offsetY: 0,
    //                     }),
    //                 });
    //                 break;
    //             case "background":
    //                 activeObject.set({
    //                     textBackgroundColor: "#ccc",
    //                 });
    //                 break;
    //             default:
    //                 console.warn("Unknown style:", style);
    //                 break;
    //         }
    //         activeObject.canvas.renderAll();
    //     } else {
    //         console.error("Text effects only apply to i-text objects");
    //     }
    // };
    // const createCurvedTextGroup = (canvas, activeObject) => {
    //     if (!canvas || typeof canvas.remove !== "function" || typeof canvas.add !== "function") {
    //         console.error("Invalid canvas123.", canvas);
    //         return;
    //     }
    //     if (!activeObject || activeObject.type !== "i-text") {
    //         console.error("Invalid active object", activeObject);
    //         return;
    //     }

    //     const text = activeObject.text;
    //     if (!text || text.length === 0) {
    //         console.error("Empty text in activeObject");
    //         return;
    //     }
    //     const radius = 150;
    //     const spacingAngle = Math.PI / (text.length + 1);
    //     const centerX = activeObject.left || 0;
    //     const centerY = activeObject.top || 0;

    //     // Remove original text object
    //     //canvas.remove(activeObject);
    //     try {
    //         canvas.remove(activeObject);
    //     } catch (e) {
    //         console.error("Error removing activeObject from canvas:", e);
    //         return;
    //     }

    //     const chars = [];
    //     for (let i = 0; i < text.length; i++) {
    //         const char = new IText(text[i], {
    //             fontSize: activeObject.fontSize,
    //             fontFamily: activeObject.fontFamily,
    //             fill: activeObject.fill || "#000",
    //             originX: "center",
    //             originY: "center",
    //             selectable: false,
    //         });
    //         const angle = -Math.PI / 2 + spacingAngle * (i + 1);
    //         char.left = centerX + radius * Math.cos(angle);
    //         char.top = centerY + radius * Math.sin(angle);
    //         char.angle = (angle * 180) / Math.PI + 90;
    //         chars.push(char);
    //     }

    //     const group = new Group(chars, {
    //         left: centerX,
    //         top: centerY,
    //         originX: "center",
    //         originY: "center",
    //     });

    //     // canvas.add(group);
    //     // canvas.setActiveObject(group);
    //     // canvas.renderAll();
    //     try {
    //         canvas.add(group);
    //         canvas.setActiveObject(group);
    //         canvas.renderAll();
    //     } catch (e) {
    //         console.error("Error adding group to canvas:", e);
    //     }
    // };

    const bringToFront = () => {
        canvasRef.current?.bringToFront();
    };

    const bringForward = () => {
        canvasRef.current?.bringForward();
    };

    const sendBackward = () => {
        canvasRef.current?.sendBackward();
    };

    const sendToBack = () => {
        canvasRef.current?.sendToBack();
    };

    const alignObject = (position) => {
        const canvas = canvasRef.current;
        const obj = canvas?.getActiveObject();
        if (!obj || !canvas) return;

        const { width, height } = canvas;

        switch (position) {
            case "top":
                obj.top = 0;
                break;
            case "bottom":
                obj.top = height - obj.getScaledHeight();
                break;
            case "left":
                obj.left = 0;
                break;
            case "right":
                obj.left = width - obj.getScaledWidth();
                break;
            case "center":
                obj.left = (width - obj.getScaledWidth()) / 2;
                break;
            case "middle":
                obj.top = (height - obj.getScaledHeight()) / 2;
                break;
            default:
                break;
        }

        obj.setCoords();
        obj.canvas.renderAll();
    };

    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);

    const applySize = () => {
        const canvas = canvasRef.current;
        const obj = canvas?.getActiveObject();
        if (!obj) return;
        obj.set({
            width: parseFloat(width),
            height: parseFloat(height),
            scaleX: 1,
            scaleY: 1,
        });
        obj.setCoords();
        obj.canvas.renderAll();
    };

    const handleDuplicate = () => {
        canvasRef.current?.duplicateActiveText();
    };

    return (
        <>
            <NavbarCard />
            <div className="edit-page">
                <aside className="left-sidebar">
                    <div className="menu-section">
                        <ul>
                            <li
                                className={activeSection === "template" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("template")}>
                                <img src={Templates} alt="Templates" />
                                <span>Templates</span>
                            </li>
                            <li
                                className={activeSection === "elements" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("elements")}>
                                <img src={Elements} alt="Elements" />
                                <span>Elements</span>
                            </li>
                            <li
                                className={activeSection === "uploads" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("uploads")}>
                                <img src={Uploads} alt="Uploads" />
                                <span>Uploads</span>
                            </li>
                            <li
                                className={activeSection === "text" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("text")}>
                                <img src={Text1} alt="Text" />
                                <span>Text</span>
                            </li>
                            <li
                                className={activeSection === "draw" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("draw")}>
                                <img src={Draw} alt="Draw" />
                                <span>Draw</span>
                            </li>
                            <li
                                className={activeSection === "project" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("project")}>
                                <img src={Project} alt="Project" />
                                <span>Project</span>
                            </li>
                            <li
                                className={activeSection === "background" ? "active-menu-item" : ""}
                                onClick={() => setActiveSection("background")}>
                                <img src={Background} alt="Background" />
                                <span>Background</span>
                            </li>
                        </ul>
                    </div>
                </aside>

                <aside className="sidebar">
                    {activeSection === "template" && (
                        <div className="template-section">
                            <input type="text" placeholder="Search Here" className="search-bar" />
                            <div className="section-heading">
                                <span>All Templates</span>
                            </div>
                            <div className="tag-buttons">
                                <button>Birthday</button>
                                <button>Thank You</button>
                                <button>New Year</button>
                                <button>Wedding</button>
                            </div>

                            <div className="section-heading">
                                <span>Recently Used</span>
                                <Link to="/">See all</Link>
                            </div>
                            <div className="template-grid">
                                <img src={R1} alt="Recent Template 1" />
                                <img src={R2} alt="Recent Template 2" />
                            </div>

                            <div className="section-heading">
                                <span>All Templates</span>
                                <a href="/">See all</a>
                            </div>
                            <div className="template-grid">
                                <img src={A1} alt="Template A" />
                                <img src={A2} alt="Template B" />
                                <img src={A3} alt="Template C" />
                                <img src={A4} alt="Template D" />
                            </div>
                        </div>
                    )}

                    {activeSection === "elements" && (
                        <div className="elements">Elements</div>
                    )}

                    {activeSection === "uploads" && (
                        <div className="uploads">Uploads</div>
                    )}

                    {activeSection === "text" && (
                        <div className="text-section">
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
                                        onClick={() => {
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
                                        }}
                                        style={{ fontFamily: font }}
                                    >
                                        {font}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {activeSection === "draw" && (
                        <div className="draw">Draw</div>
                    )}

                    {activeSection === "project" && (
                        <div className="project">project</div>
                    )}

                    {activeSection === "background" && (
                        <div className="background">background</div>
                    )}

                    {activeSection === "edit" && (
                        <div className="edit-effect">
                            <h4 className="heading">Edit</h4>
                            <div className="effect-section">
                                <h5>Effect</h5>
                                <div className="effect-icons">
                                    <div className="effect-icon">
                                        <img src={Shadows} alt="Shadows" />
                                        <p>Shadows</p>
                                    </div>
                                    <div className="effect-icon">
                                        <img src={Duotone} alt="Duotone" />
                                        <p>Duotone</p>
                                    </div>
                                    <div className="effect-icon">
                                        <img src={Blur} alt="Blur" />
                                        <p>Blur</p>
                                    </div>
                                    <div className="effect-icon">
                                        <img src={AutoFocus} alt="Auto Focus" />
                                        <p>Auto Focus</p>
                                    </div>
                                    <div className="effect-icon">
                                        <img src={FaceRetouch} alt="Face Retouch" />
                                        <p>Face Retouch</p>
                                    </div>
                                </div>

                            </div>

                            <div className="adjustment-section">
                                <h5>Adjustment</h5>
                                {[
                                    "Brightness",
                                    "Contrast",
                                    "Exposure",
                                    "Saturation",
                                    "Tint",
                                    "Temperature",
                                    "Gaussian Blur",
                                ].map((label) => (
                                    <div className="slider-group" key={label}>
                                        <label className="slider-label">{label}</label>
                                        <div className="slider-wrapper">
                                            <input type="range" min="-100" max="100" defaultValue="0" />
                                            <input type="number" defaultValue="0" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeSection === "filter" && (
                        <div className="filter-panel">
                            <h4 className="heading">Filter</h4>
                            <div className="filter-none">
                                <div className="filter-icon"><img src={None} alt="None" /></div>
                                <p>None</p>
                            </div>
                            <div className="filter-categories">
                                {["Natural", "Warm", "Cool", "Vivid", "Soft", "Vintage", "Mono", "Color Pop"].map((category) => (
                                    <div className="filter-category" key={category}>
                                        <span>{category}</span>
                                        <span className="arrow-dropdown"><img src={filterdropdown} alt="filterdropdown" /></span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeSection === "border" && (
                        <div className="border-panel">
                            <h4 className="heading">Border</h4>
                            <div className="border-types">
                                {[
                                    { label: "None", icon: bordernone },
                                    { label: "Solid", icon: solid },
                                    { label: "2 Dashed", icon: twodashed },
                                    { label: "3 Dashed", icon: threedashed },
                                    { label: "Dotted", icon: dotted },
                                ].map(({ label, icon }) => (
                                    <div className="border-option" key={label}>
                                        <div className="border-icon">
                                            <img src={icon} alt={label} />
                                        </div>
                                        <span className="border-label">{label}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-control">
                                <label>Border Weight</label>
                                <div className="slider-group">
                                    <input type="range" min="0" max="100" defaultValue="0" />
                                    <input type="number" defaultValue="0" />
                                </div>
                            </div>
                            <div className="corner-control">
                                <h5>Corner</h5>
                                <label>Corner Rounding</label>
                                <div className="slider-group">
                                    <input type="range" min="0" max="100" defaultValue="0" />
                                    <input type="number" defaultValue="0" />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === "animation" && (
                        <div className="animate-container">
                            <h4 className="title">Text Animate</h4>
                            <div className="grid">
                                {animationOptions.map((option) => (
                                    <div className="animate-option" key={option.label} onClick={() => handleAnimationClick(option.style)}>
                                        <div className={`circle ${option.style}`}></div>
                                        <div className="label">{option.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeSection === "effect" && (
                        <div className="effect-panel">
                            <h4 className="title">Text Effect</h4>
                            <div className="effects-grid">
                                {textEffects.map((effect) => (
                                    <div
                                        key={effect.style}
                                        className={`effect-option ${selectedEffect === effect.style ? "active" : ""}`}
                                        onClick={() => handleTextEffectClick(effect.style)}
                                    >
                                        <div className={`preview ${effect.style}`}>{effect.preview}</div>
                                        <div className="label">{effect.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeSection === "position" && (
                        <div className="position-popup">
                            <h4 className="heading">Position</h4>
                            <div className="section">
                                <h5>Layers position</h5>
                                <div className="icon-group">
                                    <span onClick={bringToFront}><img src={bringToFrontIcon} alt="Bring to Front" /> Bring to Front</span>
                                    <span onClick={bringForward}><img src={bringForwardIcon} alt="Bring Forward" /> Bring Forward</span>
                                    <span onClick={sendBackward}><img src={sendBackwardIcon} alt="Send Backward" /> Send Backward</span>
                                    <span onClick={sendToBack}><img src={sendToBackIcon} alt="Send to Back" /> Send to Back</span>
                                </div>
                            </div>
                            <div className="section">
                                <h5>Align to Page</h5>
                                <div className="icon-group align-icons">
                                    <span onClick={() => alignObject("top")}><img src={topIcon} alt="Top" />Top</span>
                                    <span onClick={() => alignObject("left")}><img src={leftIcon} alt="Left" />Left</span>
                                    <span onClick={() => alignObject("middle")}><img src={middleIcon} alt="Middle" />Middle</span>
                                    <span onClick={() => alignObject("center")}><img src={centerIcon} alt="Center" />Center</span>
                                    <span onClick={() => alignObject("bottom")}><img src={bottomIcon} alt="Bottom" />Bottom</span>
                                    <span onClick={() => alignObject("right")}><img src={rightIcon} alt="Right" />Right</span>
                                </div>
                            </div>
                            <div className="input-group">
                                <div>
                                    <label>Width</label>
                                    <input type="number" value={width} onChange={(e) => setWidth(e.target.value)} />
                                </div>
                                <div>
                                    <label>Height</label>
                                    <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
                                </div>
                                <button onClick={applySize}>Apply</button>
                            </div>
                        </div>
                    )}

                    {activeSection === "color" && (
                        <div className="color-picker-container">
                            <h4>Color</h4>
                            <div className="color-grid">
                                {colorPalette.map((color, index) => (
                                    <div
                                        key={index}
                                        className="color-circle"
                                        style={{ backgroundColor: color }}
                                        onClick={() => handleColorChange(color)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </aside>
                {/* Center Canvas */}
                <main main className="editor-canvas">
                    <div className="topbar">
                        {activeSection !== "text" && (
                            <>
                                <div
                                    className={`topbar-item ${activeSection === "edit" ? "active-item" : ""}`}
                                    onClick={() => setActiveSection("edit")}>
                                    <img src={editpicture} alt="editpicture" />
                                    <span>Edit</span>
                                </div>
                                <div
                                    className={`topbar-item ${activeSection === "filter" ? "active-item" : ""}`}
                                    onClick={() => setActiveSection("filter")}>
                                    <img src={filter} alt="filter" />
                                    <span>Filter</span>
                                </div>
                                <div
                                    className={`topbar-item ${activeSection === "border" ? "active-item" : ""}`}
                                    onClick={() => setActiveSection("border")}>
                                    <img src={border} alt="border" />
                                </div>
                                <div
                                    className={`topbar-item ${activeSection === "crop" ? "active-item" : ""}`}
                                    onClick={() => setActiveSection("template")}>
                                    <img src={Crop} alt="Crop" />
                                    <span>Crop</span>
                                </div>
                                <div
                                    className={`topbar-item ${activeSection === "flip" ? "active-item" : ""}`}
                                    onClick={() => {
                                        setActiveSection("template");
                                        setShowFlipPopup((prev) => !prev);
                                    }}>
                                    <img src={Filp} alt="Filp" />
                                    <span>Filp</span>
                                </div>

                                {showFlipPopup && (
                                    <div className="flip-popup">
                                        <div className="rotate-section">
                                            <label>Rotate</label>
                                            <div className="rotate-slider">
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="360"
                                                    value={rotation}
                                                    onChange={(e) => setRotation(e.target.value)}
                                                />
                                                <span>{rotation}</span>
                                            </div>
                                        </div>
                                        <div className="flip-actions">
                                            <div className="flip-action">
                                                <span>↺</span>
                                                <p>Rotate counter clockwise</p>
                                            </div>
                                            <div className="flip-action">
                                                <span>↻</span>
                                                <p>Rotate clockwise</p>
                                            </div>
                                            <div className="flip-action">
                                                <span>⇋</span>
                                                <p>Flip horizontal</p>
                                            </div>
                                            <div className="flip-action">
                                                <span>⇅</span>
                                                <p>Flip vertical</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <button
                                    className={`topbar-item ${activeSection === "flip" ? "active-item" : ""}`}
                                    onClick={() => setActiveSection("template")}>
                                    <img src={BGRemove} alt="BG Remove" />
                                    <span>BG Remove</span>
                                </button>
                            </>
                        )}

                        {activeSection === "text" && (
                            <div className="text-toolbar">
                                <button
                                    className="toolbar-btn-brush"
                                    onClick={() => handleChangeFont("Alex Brush")}
                                >
                                    <span>Alex Brush</span>
                                </button>
                                <button className="toolbar-btn-brush" onClick={addText}>
                                    <span>Add Text</span>
                                </button>
                                <div className="font-size-controls">
                                    <button onClick={() => handleFontSize(-2)}>-</button>
                                    <span>{fontSize}</span>
                                    <button onClick={() => handleFontSize(2)}>+</button>
                                </div>
                                <div className="toolbar-buttons">
                                    <button className="toolbar-btn underline" onClick={() => setActiveSection("color")}>A</button>
                                    <button className="toolbar-btn bold" onClick={() => handleToggleStyle("bold")}>B</button>
                                    <button className="toolbar-btn italic" onClick={() => handleToggleStyle("italic")}>I</button>
                                    <button className="toolbar-btn" onClick={() => handleToggleStyle("underline")}>U</button>
                                    <button className="toolbar-btn strike" onClick={() => handleToggleStyle("strike")}>S</button>
                                    <button className="toolbar-btn case-toggle" onClick={handleToggleCase}>Aa</button>
                                    <div className="divider" />
                                    <button className="toolbar-btn align" onClick={handleCycleTextAlign}>≡</button>
                                    <button className="toolbar-btn" onClick={handleToggleSpacing}>≡↕</button>
                                </div>
                            </div>
                        )}

                        <div className="topbar-actions">
                            <div
                                className={`topbar-item ${activeSection === "transparency" ? "active-item" : ""}`}
                                onClick={() => {
                                    setActiveSection("template");
                                    setShowTransparencyPopup((prev) => !prev);
                                }}
                            >
                                <img src={Transparency} alt="Transparency" />
                            </div>
                            {showTransparencyPopup && (
                                <div className="transparency-popup">
                                    <div className="rotate-section">
                                        <label>Transparency</label>
                                        <div className="rotate-slider">
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={opacity}
                                                //onChange={(e) => setRotation(e.target.value)}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setOpacity(value);
                                                    handleSetOpacity(value);
                                                }}
                                            />
                                            <span>{opacity}%</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeSection === "text" && (
                                <>
                                    <div
                                        className={`topbar-item ${activeSection === "animation" ? "active-item" : ""}`}
                                        onClick={() => {
                                            setActiveSection("animation");
                                        }}
                                    >
                                        <img src={Animation} alt="Animation" />
                                    </div>
                                    <div
                                        className={`topbar-item ${activeSection === "effect" ? "active-item" : ""}`}
                                        onClick={() => setActiveSection("effect")}
                                    >
                                        <span>Effect</span>
                                    </div>
                                </>
                            )}
                            <div
                                className={`topbar-item ${activeSection === "position" ? "active-item" : ""}`}
                                onClick={() => setActiveSection("position")}
                            >
                                <span>Position</span>
                            </div>
                            {activeSection !== "text" && (
                                <div className="topbar-item" onClick={handleDuplicate}>
                                    <img src={Duplicate} alt="Duplicate" />
                                </div>
                            )}
                            <div className="topbar-item">
                                <img src={lock} alt="lock" />
                            </div>
                            <div className="topbar-item">
                                <img src={Delete} alt="Delete" />
                            </div>
                        </div>
                    </div>
                    <Canvass ref={canvasRef} selectedFont={selectedFont} />
                </main>

                <aside className="page-preview">
                    <div className="top-buttons">
                        <button className="btn-pages">Pages</button>
                        <button className="btn-layers">Layers</button>
                    </div>
                    <img src={Bcard1} alt="Preview" />
                    <div className="btn-add-wrapper">
                        <button className="btn-add-page">
                            <img src={Vector} alt="Vector" />
                            Add New Page
                        </button>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default EditCardPage;
