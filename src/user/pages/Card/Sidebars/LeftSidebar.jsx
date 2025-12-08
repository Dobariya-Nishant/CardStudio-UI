import React from 'react';
import Templates from "../../../../assets/GreetingCard/Templates.png"
import Elements from "../../../../assets/GreetingCard/Elements.png"
import Uploads from "../../../../assets/GreetingCard/Uploads.png"
import Text from "../../../../assets/GreetingCard/Text.png"
import Draw from "../../../../assets/GreetingCard/Draw.png"
import Project from "../../../../assets/GreetingCard/Project.png"
import Background from "../../../../assets/GreetingCard/Background.png"

const LeftSidebar = ({ activeSection, setActiveSection }) => {
    const menuItems = [
        { id: "template", label: "Templates", icon: Templates },
        { id: "elements", label: "Elements", icon: Elements },
        { id: "uploads", label: "Uploads", icon: Uploads },
        { id: "text", label: "Text", icon: Text },
        // { id: "draw", label: "Draw", icon: Draw },
        { id: "project", label: "Project", icon: Project },
        { id: "background", label: "Background", icon: Background },
        { id: "video-generate", label: "AI Video", icon: Background },
    ];

    return (
        <aside className="left-sidebar1">
            <div className="menu-section1">
                <ul>
                    {menuItems.map(({ id, label, icon }) => (
                        <li
                            key={id}
                            className={activeSection === id ? "active-menu-item" : ""}
                            onClick={() => setActiveSection(id)}
                        >
                            <img src={icon} alt={label} />
                            <span>{label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </aside >
    );
};

export default LeftSidebar;
