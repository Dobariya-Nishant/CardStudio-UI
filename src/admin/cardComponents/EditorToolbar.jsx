import React from "react";
import { IText } from "fabric";
import Undo from "../../assets/Admin/CardImages/Undo.png";
import Redu from "../../assets/Admin/CardImages/Redu.png";
import Edit from "../../assets/Admin/CardImages/Edit.png";
import Filter from "../../assets/Admin/CardImages/Filter.png";
import Border from "../../assets/Admin/CardImages/Border.png";
import Crop from "../../assets/Admin/CardImages/Crop.png";
import Flip from "../../assets/Admin/CardImages/Flip.png";
import Color from "../../assets/Admin/CardImages/Color.png";
import BGRemove from "../../assets/Admin/CardImages/BGRemove.png";
import Transparency from "../../assets/Admin/CardImages/Transparency.png";
import Duplicate from "../../assets/Admin/CardImages/Duplicate.png";
import Lock from "../../assets/Admin/CardImages/Lock.png";
import Delete from "../../assets/Admin/CardImages/Delete.png";
import Text from "../../assets/GreetingCard/Text.png";
import Upload from "../../assets/GreetingCard/Uploads.png";
import Bold from "../../assets/GreetingCard/Bold.png";
import Italic from "../../assets/GreetingCard/Italic.png";
import Underline from "../../assets/GreetingCard/Underline.png";
import Strike from "../../assets/GreetingCard/Strike.png";
import Capital from "../../assets/GreetingCard/Capital.png";
import TextAlign from "../../assets/GreetingCard/TextAlign.png";
import LineHeight from "../../assets/GreetingCard/LineHeight.png";

const imageToolbar = [
    { label: "", img: Undo },
    { label: "", img: Redu },
    { divider: true },
    { label: "", img: Edit, actionKey: "Edit" },
    { label: "", img: Text, actionKey: "Text" },
    { label: "", img: Upload, actionKey: "Upload" },
    { label: "Filter", img: Filter, actionKey: "Filter" },
    { divider: true },
    { label: "", img: Border, actionKey: "Border" },
    { label: "Crop", img: Crop },
    { label: "Flip", img: Flip, actionKey: "Flip" },
    { label: "BG Remove", img: BGRemove, highlight: true },
    { label: "", img: Transparency, actionKey: "Transparency" },
    { label: "Position", img: "", actionKey: "Position" },
    { label: "", img: Duplicate, actionKey: "Duplicate" },
    { label: "", img: Delete, actionKey: "Delete" },
    { label: "", img: Lock },
    
];


const textToolbar = [
    { label: "Add Text", actionKey: "AddText" },
    { label: "", img: Text, actionKey: "Text" },
    { label: "-", actionKey: "FontSizeDown" },
    { label: "14" },
    { label: "+", actionKey: "FontSizeUp" },
    { label: "", img: Color, actionKey: "Color" },
    { label: "", img: Bold, actionKey: "Bold" },
    { label: "", img: Italic, actionKey: "Italic" },
    { label: "", img: Underline, actionKey: "Underline" },
    { label: "", img: Strike, actionKey: "Strike" },
    { label: "", img: Capital, actionKey: "Capital" },
    { label: "", img: TextAlign, actionKey: "AlignCenter" },
    { label: "", img: LineHeight, actionKey: "LineHeightUp" },
    { label: "", actionKey: "LineHeightDown" },
    { label: "Effect", actionKey: "Effect" },
    { label: "Position", actionKey: "Position" },
    { label: "", img: Duplicate, actionKey: "Duplicate" },
    { label: "", img: Delete, actionKey: "Delete" },
    { label: "", img: Lock },
];

const EditorToolbar = ({
    canvas,
    selectedObject,
    setActiveSidebar,
    setShowTransparencyPopup,
    setShowFlipPopup,
    onAddText,
}) => {
    const isTextSelected = selectedObject?.type === "i-text";
    //const [fontSize, setFontSize] = useState(14);
    const handleToolbarAction = (actionKey) => {
        const active = canvas?.getActiveObject();

        switch (actionKey) {
            case "AddText":
            case "Text":
                onAddText();
                return;

            case "Edit":
            case "Upload":
            case "Filter":
            case "Border":
            case "Color":
            case "Position":
                setActiveSidebar(actionKey);
                return;

            case "Transparency":
                setShowTransparencyPopup((prev) => !prev);
                return;

            case "Flip":
                setShowFlipPopup((prev) => !prev);
                return;

            case "Duplicate":
                if (!active) return;
                if (active.type === "i-text") {
                    const { type, ...props } = active.toObject();
                    const cloned = new IText(props.text, {
                        ...props,
                        left: active.left + 20,
                        top: active.top + 20,
                    });
                    canvas.add(cloned);
                    canvas.setActiveObject(cloned);
                    canvas.renderAll();
                } else {
                    active.clone((cloned) => {
                        cloned.set({
                            left: active.left + 20,
                            top: active.top + 20,
                        });
                        canvas.add(cloned);
                        canvas.setActiveObject(cloned);
                        canvas.renderAll();
                    });
                }
                return;

            case "Delete":
                if (active) {
                    canvas.remove(active);
                    canvas.discardActiveObject();
                    canvas.requestRenderAll();
                }
                return;
        }

        if (active && active.type === "i-text") {
            const update = (props) => {
                active.set(props);
                canvas.renderAll();
            };

            switch (actionKey) {
                case "Bold":
                    update({ fontWeight: active.fontWeight === "bold" ? "normal" : "bold" });
                    break;
                case "Italic":
                    update({ fontStyle: active.fontStyle === "italic" ? "normal" : "italic" });
                    break;
                case "Underline":
                    update({ underline: !active.underline });
                    break;
                case "Strike":
                    update({ linethrough: !active.linethrough });
                    break;
                case "Capital":
                    const isUpper = active.text === active.text.toUpperCase();
                    update({ text: isUpper ? active.text.toLowerCase() : active.text.toUpperCase() });
                    break;
                case "AlignLeft":
                    update({ textAlign: "left" });
                    break;
                case "AlignCenter":
                    update({ textAlign: "center" });
                    break;
                case "AlignRight":
                    update({ textAlign: "right" });
                    break;
                case "LineHeightUp":
                    update({ lineHeight: (active.lineHeight || 1.2) + 0.1 });
                    break;
                case "LineHeightDown":
                    update({ lineHeight: Math.max(0.5, (active.lineHeight || 1.2) - 0.1) });
                    break;
                case "FontSizeUp":
                    update({ fontSize: (active.fontSize || 14) + 1 });
                    break;
                case "FontSizeDown":
                    update({ fontSize: Math.max(1, (active.fontSize || 14) - 1) });
                    break;
                case "Effect":
                    setActiveSidebar(actionKey);
                    return;
                    break;
                default:
                    break;
            }
        }
    };

    const toolbarToRender = isTextSelected ? textToolbar : imageToolbar;

    return (
        <div className="toolbar-wrapper">
            {toolbarToRender.map((item, index) =>
                item.divider ? (
                    <div key={index} className="toolbar-divider" />
                ) : (
                    <button
                        key={index}
                        className={`toolbar-btn ${item.highlight ? "highlight" : ""}`}
                        title={item.label}
                        onClick={() => handleToolbarAction(item.actionKey)}
                    >
                        {item.img && <img src={item.img} alt={item.label} className="toolbar-icon" />}
                        {item.label && <span className="toolbar-label">{item.label}</span>}
                    </button>
                )
            )}
        </div>
    );
};

export default EditorToolbar;
