import React, { useState, useEffect } from 'react';
import { Rect, Circle, Triangle, Line, Ellipse, Polygon, Path, FabricImage } from 'fabric';
import adImage from "../../../../assets/GreetingCard/ad-image.png"


const LINE_TYPES = [
    { type: 'solid' },
    { type: 'dashed' },
    { type: 'dotted' },
    { type: 'arrow-right' },
    { type: 'arrow-thin-right' },
    { type: 'dotted-arrow-right' },
    { type: 'solid-2' },
    { type: 'arrow-both' },
    { type: 'dotted-arrow-both' },
    { type: 'arrow-left-filled' },
    { type: 'circle-ends' },
    { type: 'diamond-ends' },
    { type: 'square-ends' },
    { type: 'hollow-square-ends' },
    { type: 'hollow-diamond-ends' },
];

const shapesList = [
    {
        name: "Square",
        type: "Shape",
        subType: "rect",
        render: () => <div style={{ width: 24, height: 24, background: "#ce1818ff" }} />
    },
    {
        name: "Rounded Rectangle",
        type: "Shape",
        subType: "rounded-rect",
        render: () => <div style={{ width: 24, height: 20, borderRadius: 6, background: "#ce1818ff" }} />
    },
    {
        name: "Circle",
        type: "Shape",
        subType: "circle",
        render: () => <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#ce1818ff" }} />
    },
    {
        name: "Triangle",
        type: "Shape",
        subType: "triangle",
        render: () => (
            <div style={{
                width: 0, height: 0,
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderBottom: "24px solid black",
                background: "#ce1818ff",
            }} />
        )
    },
    {
        name: "Inverted Triangle",
        type: "Shape",
        subType: "inv-triangle",
        render: () => (
            <div style={{
                width: 0, height: 0,
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderTop: "24px solid black",
                background: "#ce1818ff",
            }} />
        )
    },
    {
        name: "Diamond",
        type: "Shape",
        subType: "diamond",
        render: () => (
            <div style={{
                width: 20,
                height: 20,
                background: "#ce1818ff",
                transform: "rotate(45deg)"
            }} />
        )
    },
    {
        name: "Pentagon",
        type: "Shape",
        subType: "pentagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="50,0 100,38 81,100 19,100 0,38" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Hexagon",
        type: "Shape",
        subType: "hexagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="50,0 93,25 93,75 50,100 7,75 7,25" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Heptagon",
        type: "Shape",
        subType: "heptagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="50,0 90,30 80,80 50,100 20,80 10,30" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Octagon",
        type: "Shape",
        subType: "octagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="30,0 70,0 100,30 100,70 70,100 30,100 0,70 0,30" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Star 4 Point",
        type: "Shape",
        subType: "star4",
        render: () => <div style={{ fontSize: 18, color: "#ce1818ff" }}>✦</div>
    },
    {
        name: "Star 5 Point",
        type: "Shape",
        subType: "star5",
        render: () => <div style={{ fontSize: 18, color: "#ce1818ff" }}>★</div>
    },
    {
        name: "Star 6 Point",
        type: "Shape",
        subType: "star6",
        render: () => <div style={{ fontSize: 18, color: "#ce1818ff" }}>✶</div>
    },
    {
        name: "Starburst",
        type: "Shape",
        subType: "starburst",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Scallop",
        type: "Shape",
        subType: "scallop",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="black" strokeDasharray="5,5" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Arrow Right",
        type: "Shape",
        subType: "arrow-right",
        render: () => <div style={{ fontSize: 20, color: "#ce1818ff" }}>➡</div>
    },
    {
        name: "Arrow Left",
        type: "Shape",
        subType: "arrow-left",
        render: () => <div style={{ fontSize: 20, color: "#ce1818ff" }}>⬅</div>
    },
    {
        name: "Arrow Up",
        type: "Shape",
        subType: "arrow-up",
        render: () => <div style={{ fontSize: 20, color: "#ce1818ff" }}>⬆</div>
    },
    {
        name: "Arrow Down",
        type: "Shape",
        subType: "arrow-down",
        render: () => <div style={{ fontSize: 20, color: "#ce1818ff" }}>⬇</div>
    },
    {
        name: "Capsule",
        type: "Shape",
        subType: "capsule",
        render: () => <div style={{ width: 28, height: 14, borderRadius: "999px", background: "#ce1818ff" }} />
    },
    {
        name: "Chevron",
        type: "Shape",
        subType: "chevron",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="0,50 50,0 100,50 50,100" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Heart",
        type: "Shape",
        subType: "heart",
        render: () => <div style={{ fontSize: 18 }}>❤️</div>
    },
    {
        name: "Trapezoid",
        type: "Shape",
        subType: "trapezoid",
        render: () => (
            <svg width="30" height="20">
                <polygon points="5,20 25,20 20,0 10,0" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Half Circle",
        type: "Shape",
        subType: "half-circle",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <path d="M100,100 A50,50 0 0,0 0,100 Z" fill="#ce1818ff" />
            </svg>
        )
    },
    {
        name: "Rounded Bottom",
        type: "Shape",
        subType: "bottom-round",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <path d="M0,0 H100 V70 Q50,100 0,70 Z" fill="#ce1818ff" />
            </svg>
        )
    }
];
const STICKER_CATEGORIES = ['Birthday', 'Animals', 'Emoji', 'Babies', 'Flowers'];
const GIPHY_API_KEY = 'TIg4ZmSJQTkJwFFtUEDTaCvEqtoLoTlV';

const ElementsPanel = ({ canvasRef }) => {
    const [showAllShapes, setShowAllShapes] = useState(false);
    const displayedShapes = showAllShapes ? shapesList : shapesList.slice(0, 10);

    const toggleShapes = () => setShowAllShapes(!showAllShapes);

    const addShapeToCanvas = (subType) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas) return;
        let shape = null;
        switch (subType) {
            case "rect":
                shape = new Rect({
                    width: 100, height: 100,
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;

            case "rounded-rect":
                shape = new Rect({
                    width: 120, height: 80,
                    rx: 20, ry: 20,
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;

            case "circle":
                shape = new Circle({
                    radius: 50,
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;

            case "triangle":
                shape = new Triangle({
                    width: 100, height: 100,
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;

            case "inv-triangle":
                shape = new Polygon(
                    [{ x: 0, y: 100 }, { x: 50, y: 0 }, { x: 100, y: 100 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "diamond":
                shape = new Polygon(
                    [{ x: 50, y: 0 }, { x: 100, y: 50 }, { x: 50, y: 100 }, { x: 0, y: 50 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "pentagon":
                shape = new Polygon(
                    [{ x: 50, y: 0 }, { x: 100, y: 38 }, { x: 81, y: 100 }, { x: 19, y: 100 }, { x: 0, y: 38 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "hexagon":
                shape = new Polygon(
                    [{ x: 50, y: 0 }, { x: 93, y: 25 }, { x: 93, y: 75 }, { x: 50, y: 100 }, { x: 7, y: 75 }, { x: 7, y: 25 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "heptagon":
                shape = new Polygon(
                    [{ x: 50, y: 0 }, { x: 90, y: 30 }, { x: 80, y: 80 }, { x: 50, y: 100 }, { x: 20, y: 80 }, { x: 10, y: 30 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "octagon":
                shape = new Polygon(
                    [{ x: 30, y: 0 }, { x: 70, y: 0 }, { x: 100, y: 30 }, { x: 100, y: 70 },
                    { x: 70, y: 100 }, { x: 30, y: 100 }, { x: 0, y: 70 }, { x: 0, y: 30 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "star4":
                shape = new Path("M50 0 L100 50 L50 100 L0 50 Z", {
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;

            case "star5":
                shape = new Path(
                    "M 50,0 L 61,35 L 98,35 L 68,57 L 79,91 L 50,70 L 21,91 L 32,57 L 2,35 L 39,35 Z",
                    { fill: "#ce1818ff", scaleX: 1, scaleY: 1, left: 100, top: 100 }
                );
                break;

            case "star6":
                shape = new Path(
                    "M50,0 L100,25 L75,75 L25,75 L0,25 Z M50,100 L75,25 L25,25 Z",
                    { fill: "#ce1818ff", scaleX: 1, scaleY: 1, left: 100, top: 100 }
                );
                break;

            case "starburst":
                shape = new Circle({
                    radius: 50,
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;

            case "scallop":
                shape = new Circle({
                    radius: 50,
                    fill: "#ce1818ff", stroke: "black",
                    strokeDashArray: [5, 5],
                    left: 100, top: 100
                });
                break;

            case "capsule":
                shape = new Rect({
                    width: 120, height: 50,
                    rx: 50, ry: 50,
                    fill: "#ce1818ff", left: 100, top: 100
                });
                break;
                

            case "chevron":
                shape = new Polygon(
                    [{ x: 0, y: 50 }, { x: 50, y: 0 }, { x: 100, y: 50 }, { x: 50, y: 100 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "heart":
                shape = new Path(
                    "M272.7,0c-76.8,0-139.3,62.5-139.3,139.3c0,76.8,139.3,178.7,139.3,178.7s139.3-101.9,139.3-178.7C411.9,62.5,349.5,0,272.7,0z",
                    { fill: "#ce1818ff", scaleX: 0.1, scaleY: 0.1, left: 100, top: 100 }
                );
                break;

            case "trapezoid":
                shape = new Polygon(
                    [{ x: 30, y: 0 }, { x: 70, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }],
                    { fill: "#ce1818ff", left: 100, top: 100 }
                );
                break;

            case "half-circle":
                shape = new Path("M100,100 A50,50 0 0,0 0,100 Z", {
                    fill: "#ce1818ff", scaleX: 2, scaleY: 2, left: 100, top: 100
                });
                break;

            case "bottom-round":
                shape = new Path("M0,0 H100 V70 Q50,100 0,70 Z", {
                    fill: "#ce1818ff", scaleX: 1.5, scaleY: 1.5, left: 100, top: 100
                });
                break;

            case "arrow-right":
                shape = new Path("M0 50 L80 50 L60 30 M80 50 L60 70", {
                    stroke: "#ce1818ff", fill: "", strokeWidth: 5,
                    left: 100, top: 100
                });
                break;

            case "arrow-left":
                shape = new Path("M80 50 L0 50 L20 30 M0 50 L20 70", {
                    stroke: "#ce1818ff", fill: "", strokeWidth: 5,
                    left: 100, top: 100
                });
                break;

            case "arrow-up":
                shape = new Path("M50 0 L30 20 L70 20 Z M50 20 L50 100", {
                    stroke: "#ce1818ff", fill: "#ce1818ff",
                    strokeWidth: 2, left: 100, top: 100
                });
                break;

            case "arrow-down":
                shape = new Path("M50 100 L30 80 L70 80 Z M50 0 L50 80", {
                    stroke: "#ce1818ff", fill: "#ce1818ff",
                    strokeWidth: 2, left: 100, top: 100
                });
                break;

            default:
                console.log("Shape not implemented:", subType);
                return;
        }
        if (shape) {
            shape.customType = "Shape";
            shape.subType = subType;
            canvas.add(shape);
            canvas.setActiveObject(shape);
            canvas.renderAll();
        }
    };

    const [category, setCategory] = useState('Birthday');
    const [stickers, setStickers] = useState([]);
    useEffect(() => {
        const fetchStickers = async () => {
            try {
                const res = await fetch(
                    `https://api.giphy.com/v1/stickers/search?api_key=${GIPHY_API_KEY}&q=${category}`
                );
                const data = await res.json();
                setStickers(data.data);
            } catch (err) {
                console.error('Error fetching stickers:', err);
            }
        };

        fetchStickers();
    }, [category]);

    const addStickerToCanvas = (url) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas) return;
        FabricImage.fromURL(url).then((img) => {
            img.set({
                left: 100,
                top: 100,
                scaleX: 0.5,
                scaleY: 0.5,
                selectable: true,
            });
            canvas.add(img);
            canvas.setActiveObject(img);
            canvas.renderAll();
        });
    };

    const addLineToCanvas = (subType) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas) return;

        const line = new Line([50, 50, 200, 50], {
            stroke: 'black',
            strokeWidth: 2,
            selectable: true,
        });

        line.set({
            type: "Line",
            subType: subType,
        });

        const triangle = new Triangle({
            width: 10,
            height: 12,
            fill: 'black',
            left: 200,
            top: 50,
            angle: 90,
            originX: 'center',
            originY: 'center',
        });

        switch (subType) {
            case 'solid':
            case 'solid-2':
                break;

            case 'dashed':
                line.set({ strokeDashArray: [10, 5] });
                break;

            case 'dotted':
                line.set({ strokeDashArray: [2, 4] });
                break;

            case 'arrow-right':
                canvas.add(line, triangle);
                return;

            case 'arrow-thin-right':
                triangle.set({ width: 6, height: 8 });
                canvas.add(line, triangle);
                return;

            case 'dotted-arrow-right':
                line.set({ strokeDashArray: [2, 4] });
                canvas.add(line, triangle);
                return;

            case 'arrow-both':
                const leftTriangle = new Triangle({
                    width: 10,
                    height: 12,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    angle: -90,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, leftTriangle, triangle);
                return;

            case 'dotted-arrow-both':
                line.set({ strokeDashArray: [2, 4] });
                const leftTri = new Triangle({
                    width: 10,
                    height: 12,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    angle: -90,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, leftTri, triangle);
                return;

            case 'arrow-left-filled':
                const arrowLeft = new Triangle({
                    width: 10,
                    height: 12,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    angle: -90,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, arrowLeft);
                return;

            case 'circle-ends':
                const circle1 = new Circle({
                    radius: 4,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const circle2 = new Circle({
                    radius: 4,
                    fill: 'black',
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, circle1, circle2);
                return;

            case 'diamond-ends':
                const diamond1 = new Rect({
                    width: 10,
                    height: 10,
                    fill: 'black',
                    angle: 45,
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const diamond2 = new Rect({
                    width: 10,
                    height: 10,
                    fill: 'black',
                    angle: 45,
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, diamond1, diamond2);
                return;

            case 'square-ends':
                const square1 = new Rect({
                    width: 8,
                    height: 8,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const square2 = new Rect({
                    width: 8,
                    height: 8,
                    fill: 'black',
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, square1, square2);
                return;

            case 'hollow-square-ends':
                const hollowSquare1 = new Rect({
                    width: 8,
                    height: 8,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const hollowSquare2 = new Rect({
                    width: 8,
                    height: 8,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, hollowSquare1, hollowSquare2);
                return;

            case 'hollow-diamond-ends':
                const hollowDiamond1 = new Rect({
                    width: 10,
                    height: 10,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    angle: 45,
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const hollowDiamond2 = new Rect({
                    width: 10,
                    height: 10,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    angle: 45,
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, hollowDiamond1, hollowDiamond2);
                return;

            default:
                break;
        }

        canvas.add(line);
        canvas.setActiveObject(line);
        canvas.renderAll();
    };


    return (
        <div className="elements-panel">
            <div className="ad-section">
                <h3>Google and Activatree ads</h3>
                <img src={adImage} alt="Ad" className="ad-image" />
            </div>
            <input className="elements-search" type="text" placeholder="Search Here..." />
            <div className="section">
                <div className="section-header">
                    <span>All Elements</span>
                </div>
                <div className="subsection">
                    <div className="sub-header">
                        <span>Lines</span>
                    </div>
                    <div className="lines-preview">
                        {LINE_TYPES.map((item, i) => (
                            <div
                                key={i}
                                className={`line-preview-item ${item.type}`}
                                title={item.type}
                                onClick={() => addLineToCanvas(item.type)}
                            ></div>
                        ))}
                    </div>
                </div>
                <div className="subsection">
                    <div className="sub-header">
                        <span>Shapes</span>
                        <a onClick={toggleShapes} style={{ cursor: "pointer" }}>
                            {showAllShapes ? "See Less" : "See All"}
                        </a>
                    </div>
                    <div className="shapes-preview">
                        {(showAllShapes ? shapesList : shapesList.slice(0, 10)).map((shape, index) => (
                            <div
                                key={index}
                                className="shape-box"
                                onClick={() => addShapeToCanvas(shape.subType)}
                                title={shape.name}
                            >
                                {shape.render()}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="section">
                <div className="sub-header">
                    <span>Stickers</span>
                </div>
                <div className="sticker-categories">
                    {STICKER_CATEGORIES.map((cat, i) => (
                        <button key={i} onClick={() => setCategory(cat)} className="tag-btn">
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="stickers-grid">
                    {stickers.map((sticker, i) => (
                        <img
                            key={i}
                            src={sticker.images.fixed_height.url}
                            alt={sticker.title}
                            style={{ width: 100, height: 100, cursor: 'pointer' }}
                            onClick={() => addStickerToCanvas(sticker.images.fixed_height.url)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ElementsPanel;
