import React from "react";
import EditPanel from "./SidebarPanels/EditPanel";
import TextPanel from "./SidebarPanels/TextPanel";
import UploadPanel from "./SidebarPanels/UploadPanel";
import FilterPanel from "./SidebarPanels/FilterPanel";
import BorderPanel from "./SidebarPanels/BorderPanel";
import ColorPanel from "./SidebarPanels/ColorPanel";
import PositionPanel from "./SidebarPanels/PositionPanel";
import EffectPanel from "./SidebarPanels/EffectPanel";

const EditorSidebar = ({
    activeSidebar,
    canvas,
    filters,
    selectedColor,
    setSelectedColor,
    selectedObject,
}) => {
    return (
        <aside className="sidebar">
            <div className="sidebar-section">
                <h4>{activeSidebar}</h4>
            </div>

            {activeSidebar === "Edit" && (
                <EditPanel
                    canvas={canvas}
                    selectedObject={selectedObject}
                //filters={filters}
                />
            )}
            {activeSidebar === "Text" && <TextPanel canvas={canvas} activeObject={selectedObject} />}

            {activeSidebar === "Upload" && <UploadPanel canvas={canvas} selectedObject={selectedObject} />}

            {activeSidebar === "Filter" && <FilterPanel canvas={canvas} activeObject={selectedObject} />}

            {activeSidebar === "Border" && <BorderPanel canvas={canvas} selectedObject={selectedObject} />}

            {activeSidebar === "Color" && (
                <ColorPanel
                    canvas={canvas}
                    selectedColor={selectedColor}
                    setSelectedColor={setSelectedColor}
                    selectedObject={selectedObject}
                />

            )}
            {activeSidebar === "Position" && <PositionPanel canvas={canvas} selectedObject={selectedObject} />}
            {activeSidebar === "Effect" && <EffectPanel canvas={canvas} selectedObject={selectedObject} />}

        </aside>
    );
};

export default EditorSidebar;

