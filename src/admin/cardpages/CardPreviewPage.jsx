import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Canvas, FabricImage, IText, Shadow } from "fabric";
import { filters } from "fabric";

import "../../assets/Admin/CardPreviewPage.css";
import EditorSidebar from "../cardComponents/cardSidebar/EditorSidebar";
import EditorToolbar from "../cardComponents/EditorToolbar";
import LayersPanel from '../cardComponents/LayersPanel';
import CanvasEditor from '../cardComponents/CanvasEditor';
import FlipPopup from "../cardComponents/FlipPopup";
import TransparencyPopup from "../cardComponents/TransparencyPopup";
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from "../../utils/networkRequest";
import WebFont from "webfontloader";

const CardPreviewPage = () => {
    const navigate = useNavigate();
    const [activeSidebar, setActiveSidebar] = useState("Edit");
    const [showTransparencyPopup, setShowTransparencyPopup] = useState(false);
    const [showFlipPopup, setShowFlipPopup] = useState(false);
    const [transparencyValue, setTransparencyValue] = useState(0);
    const { id } = useParams();
    const canvasRef = useRef(null);
    const [canvas, setCanvas] = useState(null);
    const [cardData, setCardData] = useState(null);
    const [selectedObject, setSelectedObject] = useState([]);
    const [selectedColor, setSelectedColor] = useState(null);

    function loadFont(fontFamily) {
        return new Promise((resolve, reject) => {
            WebFont.load({
                google: { families: [fontFamily] },
                active: resolve,
                inactive: reject,
            });
        });
    }

    const handleAddText = () => {
        if (!canvas) return;
        const text = new IText("Double-click to edit", {
            left: 100,
            top: 100,
            fontSize: 24,
            fontFamily: "Roboto",
            editable: true,
        });
        canvas.add(text);
        canvas.setActiveObject(text);
        canvas.renderAll();
        setActiveSidebar("Text");
    };

    useEffect(() => {
        if (!canvas) return;

        const handleSelection = (e) => {
            const active = e.selected ? e.selected[0] : null;
            setSelectedObject(active);
        };

        const handleClearSelection = () => {
            setSelectedObject(null);
        };

        canvas.on('selection:created', handleSelection);
        canvas.on('selection:updated', handleSelection);
        canvas.on('selection:cleared', handleClearSelection);

        return () => {
            canvas.off('selection:created', handleSelection);
            canvas.off('selection:updated', handleSelection);
            canvas.off('selection:cleared', handleClearSelection);
        };
    }, [canvas]);

    useEffect(() => {
        const fabricCanvas = new Canvas(canvasRef.current, {
            width: 520,
            height: 800,
            backgroundColor: "#fff",
            preserveObjectStacking: true,
        });
        setCanvas(fabricCanvas);
        return () => fabricCanvas.dispose();
    }, [id]);

    // useEffect(() => {
    //     const fetchCardData = async () => {
    //         try {
    //             const response = await networkRequest("GET", API_ENDPOINTS.GET_ONE_CARD, {}, {}, {}, { id });
    //             if (!response?.data || !canvas) return;
    //             setCardData(response.data);

    //             canvas.clear();

    //             if (response?.data?.backGroundImage) {
    //                 const img = await FabricImage.fromURL(response.data.backGroundImage, { crossOrigin: "anonymous" });
    //                 img.set({
    //                     left: 0,
    //                     top: 0,
    //                     selectable: false,
    //                     event: false,
    //                     scaleX: canvas.width / img.width,
    //                     scaleY: canvas.height / img.height,
    //                 });
    //                 canvas.backgroundImage = img;
    //             }

    //             if (response?.data?.content?.length) {

    //                 for (const obj of response?.data?.content) {

    //                     if (obj.type === "IText") {
    //                         await loadFont(obj.fontFamily);
    //                         const text = await IText.fromObject(obj);
    //                         canvas.add(text);
    //                     }

    //                     if (obj.type === "Image") {
    //                         const imageUrl = obj.url || obj.src;
    //                         if (imageUrl) {
    //                             const img = await FabricImage.fromURL(imageUrl, { crossOrigin: "anonymous" });
    //                             img.set(obj);
    //                             //debugger
    //                             if (obj.filters?.length) {
    //                                 img.filters = [];
    //                                 for (const f of obj.filters) {
    //                                     switch (f.type) {
    //                                         case "Brightness":
    //                                             img.filters.push(new filters.Brightness({ brightness: f.brightness }));
    //                                             break;
    //                                         case "Contrast":
    //                                             img.filters.push(new filters.Contrast({ contrast: f.contrast }));
    //                                             break;
    //                                         case "Saturation":
    //                                             img.filters.push(new filters.Saturation({ saturation: f.saturation }));
    //                                             break;
    //                                         case "Blur":
    //                                             img.filters.push(new filters.Blur({ blur: f.blur }));
    //                                             break;
    //                                         case "BlendColor":
    //                                             img.filters.push(new filters.BlendColor({
    //                                                 color: f.color,
    //                                                 mode: f.mode,
    //                                                 alpha: f.alpha
    //                                             }));
    //                                             break;
    //                                         default:
    //                                             break;
    //                                     }
    //                                 }
    //                                 img.applyFilters();
    //                             }
    //                             canvas.add(img);
    //                         }
    //                     }
    //                 }
    //             }

    //             canvas.renderAll();

    //         } catch (error) {
    //             console.error("Failed to fetch card data:", error);
    //         }
    //     };

    //     if (canvas) {
    //         fetchCardData();
    //     }
    // }, [id, canvas]);

    useEffect(() => {
        const jsonToFabricFilter = (f) => {
            const map = {
                Brightness: () => new filters.Brightness({ brightness: f.brightness }),
                Contrast: () => new filters.Contrast({ contrast: f.contrast }),
                Saturation: () => new filters.Saturation({ saturation: f.saturation }),
                Blur: () => new filters.Blur({ blur: f.blur }),
                BlendColor: () => new filters.BlendColor({ color: f.color, mode: f.mode, alpha: f.alpha }),
            };
            return map[f.type]?.();
        };

        const loadObject = async (obj) => {
            if (obj.type === "IText") {
                await loadFont(obj.fontFamily);
                const text = await IText.fromObject(obj);
                canvas.add(text);
            }

            if (obj.type === "Image") {
                const imageUrl = obj.url || obj.src;
                if (!imageUrl) return;

                const img = await FabricImage.fromURL(imageUrl, { crossOrigin: "anonymous" });
                img.set(obj);

                if (obj.filters?.length) {
                    img.filters = obj.filters.map(jsonToFabricFilter).filter(Boolean);
                    img.applyFilters();
                }
                canvas.add(img);
            }
        };

        const fetchCardData = async () => {
            try {
                const response = await networkRequest("GET", API_ENDPOINTS.GET_ONE_CARD, {}, {}, {}, { id });
                if (!response?.data || !canvas) return;
                setCardData(response.data);

                canvas.clear();

                if (response.data.backGroundImage) {
                    const bg = await FabricImage.fromURL(response.data.backGroundImage, { crossOrigin: "anonymous" });
                    bg.set({
                        left: 0,
                        top: 0,
                        selectable: false,
                        event: false,
                        scaleX: canvas.width / bg.width,
                        scaleY: canvas.height / bg.height,
                    });
                    canvas.backgroundImage = bg;
                }

                if (response.data.content?.length) {
                    for (const obj of response.data.content) {
                        await loadObject(obj);
                    }
                }

                canvas.renderAll();
            } catch (error) {
                console.error("Failed to fetch card data:", error);
            }
        };

        if (canvas) fetchCardData();
    }, [id, canvas]);

    const handleTransparencyChange = (value) => {
        setTransparencyValue(value);

        const active = canvas.getActiveObject();
        if (active) {
            active.set({ opacity: value / 100 });
            canvas.requestRenderAll();
        }
    };

    function getFileKey(url) {
        const decoded = decodeURIComponent(url);
        const match = decoded.match(/\.amazonaws\.com\/([^?]+)/);
        const fileKey = match ? match[1] : null;
        return fileKey;
    }

    const transformCanvasObjects = (objects = []) => {
        if (!Array.isArray(objects)) return [];

        return objects.map(obj => {
            if (!obj) return null;

            // 1. Try Fabric object
            if (obj.toObject && typeof obj.toObject === 'function') {
                try {
                    const plainObj = obj.toObject(['shadow', 'filters']);

                    if (obj.filters && obj.filters.length) {
                        plainObj.filters = obj.filters.map(f => {
                            if (f && f.toObject && typeof f.toObject === 'function') {
                                return f.toObject();
                            }
                            return f;
                        });
                    }

                    if (plainObj.type === 'Image' && obj.getSrc) {
                        const fileKey = getFileKey(obj.getSrc());
                        delete plainObj.src;
                        //plainObj.url = getFileKey(obj.getSrc());
                        plainObj.url = fileKey;
                        plainObj.crossOrigin = "anonymous";
                    }

                    return plainObj;
                } catch (err) {
                    console.log("Failed to convert Fabric object, fallback to manual:", err);
                    // fallback for Fabric image
                    // if (obj.type === 'Image') {
                    //     return {
                    //         type: 'Image',
                    //         ...(obj.src && { url: getFileKey(obj.src) }),
                    //         crossOrigin: "anonymous",
                    //         left: obj.left || 0,
                    //         top: obj.top || 0,
                    //         scaleX: obj.scaleX || 1,
                    //         scaleY: obj.scaleY || 1,
                    //         angle: obj.angle || 0,
                    //         skewX: obj.skewX || 0,
                    //         skewY: obj.skewY || 0,
                    //         originX: obj.originX || 'left',
                    //         originY: obj.originY || 'top',
                    //         width: obj.width || 0,
                    //         height: obj.height || 0,
                    //         opacity: obj.opacity || 1,
                    //         visible: obj.visible !== false,
                    //         filters: obj.filters || [],
                    //         shadow: obj.shadow || null,
                    //     };
                    // }
                    // return null;
                }
            }

            // 2. Plain JS image
            else if (obj.type === 'Image' && obj.src) {
                return {
                    type: 'Image',
                    //url: getFileKey(obj.src),
                    ...(obj.src && { url: getFileKey(obj.src) }),
                    crossOrigin: "anonymous",
                    left: obj.left || 0,
                    top: obj.top || 0,
                    scaleX: obj.scaleX || 1,
                    scaleY: obj.scaleY || 1,
                    angle: obj.angle || 0,
                    skewX: obj.skewX || 0,
                    skewY: obj.skewY || 0,
                    originX: obj.originX || 'left',
                    originY: obj.originY || 'top',
                    width: obj.width || 0,
                    height: obj.height || 0,
                    opacity: obj.opacity || 1,
                    visible: obj.visible !== false,
                    filters: obj.filters || [],
                    shadow: obj.shadow || null,
                };
            }

            // 3. Text
            else if (obj.type === 'IText' || obj.type === 'Text') {
                return {
                    type: obj.type,
                    text: obj.text,
                    fontSize: obj.fontSize,
                    fontFamily: obj.fontFamily,
                    fontStyle: obj.fontStyle,
                    fontWeight: obj.fontWeight,
                    lineHeight: obj.lineHeight,
                    charSpacing: obj.charSpacing,
                    textAlign: obj.textAlign,
                    underline: obj.underline,
                    linethrough: obj.linethrough,
                    overline: obj.overline,
                    direction: obj.direction,
                    textBackgroundColor: obj.textBackgroundColor,
                    left: obj.left,
                    top: obj.top,
                    scaleX: obj.scaleX,
                    scaleY: obj.scaleY,
                    angle: obj.angle,
                    skewX: obj.skewX,
                    skewY: obj.skewY,
                    originX: obj.originX,
                    originY: obj.originY,
                    fill: obj.fill,
                    stroke: obj.stroke,
                    strokeWidth: obj.strokeWidth,
                    shadow: obj.shadow,
                    opacity: obj.opacity,
                    visible: obj.visible,
                    styles: obj.styles,
                };
            }

            console.warn("Skipping unknown object:", obj);
            return null;
        }).filter(Boolean);
    };

    const handleSaveChanges = async () => {
        if (!canvas || !cardData) return;

        try {
            const canvasObjects = canvas.getObjects();
            console.log("Canvas Objects:", canvasObjects);

            //const content = transformCanvasObjects(Array.isArray(canvasObjects) ? canvasObjects : []);
            const content = JSON.stringify(transformCanvasObjects(Array.isArray(canvasObjects) ? canvasObjects : []));
            console.log("content", content);

            const payload = {
                name: cardData.name,
                mainCategory: cardData.mainCategory?._id || cardData.mainCategory,
                ...(cardData.subCategory && { subCategory: cardData.subCategory }),
                userId: cardData.userId,
                orientation: cardData.orientation,
                price: cardData.price,
                isCustom: cardData.isCustom,
                isPremium: cardData.isPremium,
                tags: cardData.tags,

                content,
                image: getFileKey(cardData.image),
                backGroundImage: getFileKey(cardData.backGroundImage),
                color: canvas.backgroundColor || cardData.color || null,
                isPhotoSupport: canvas.isPhotoSupport ?? cardData.isPhotoSupport ?? false,
            };

            await networkRequest("PATCH", API_ENDPOINTS.UPDATE_CARD, payload, {}, {}, { cardId: id });
            alert("Changes saved successfully!");
        } catch (error) {
            console.error("Failed to save changes:", error);
        }
    };

    return (
        <div className="app-container">
            <header className="card-topbar">Preview Product</header>
            <div className="main-container">

                <EditorSidebar
                    activeSidebar={activeSidebar}
                    canvas={canvas}
                    filters={filters}
                    selectedColor={selectedColor}
                    setSelectedColor={setSelectedColor}
                    selectedObject={selectedObject}
                />

                <div className="canvas-area">

                    {/* <EditorToolbar
                        canvas={canvas}
                        setActiveSidebar={setActiveSidebar}
                        setShowTransparencyPopup={setShowTransparencyPopup}
                        setShowFlipPopup={setShowFlipPopup}
                        onAddText={handleAddText}
                    /> */}

                    <EditorToolbar
                        canvas={canvas}
                        selectedObject={selectedObject}
                        setActiveSidebar={setActiveSidebar}
                        setShowTransparencyPopup={setShowTransparencyPopup}
                        setShowFlipPopup={setShowFlipPopup}
                        onAddText={handleAddText}
                    />

                    {showFlipPopup && (
                        <FlipPopup
                            canvas={canvas}
                            onClose={() => setShowFlipPopup(false)}
                        />
                    )}

                    {showTransparencyPopup && (
                        <TransparencyPopup
                            transparencyValue={transparencyValue}
                            setTransparencyValue={handleTransparencyChange}
                            onClose={() => setShowTransparencyPopup(false)}
                        />
                    )}

                    <CanvasEditor canvasRef={canvasRef} onSave={handleSaveChanges} />

                </div>

                <LayersPanel />
            </div>
        </div>
    );
};

export default CardPreviewPage;
