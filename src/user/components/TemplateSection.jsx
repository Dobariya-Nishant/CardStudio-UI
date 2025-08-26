// TemplateSection.jsx

import React, { useRef } from 'react';
import './TemplateSection.css';
import template1 from "../../assets/template1.png"
import template2 from "../../assets/template2.png"
import template3 from "../../assets/template3.png"
import template4 from "../../assets/template4.png"
import template5 from "../../assets/template5.png"
import template6 from "../../assets/template6.png"

const TemplateSection = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (direction === 'left') {
            scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <section className="template-section">
            <h2 className="template-title">
                SELECT A FREE TEMPLATE & START DESIGNING
            </h2>
            <button className="arrow-btn" onClick={() => scroll('left')}>
                &#8592;
            </button>
            <button className="arrow-btn" onClick={() => scroll('right')}>
                &#8594;
            </button>

            <div className="template-carousel-wrapper">
                <div className="template-carousel" ref={scrollRef}>
                    <img src={template1} alt="Template 1" />
                    <img src={template2} alt="Template 2" />
                    <img src={template3} alt="Template 3" />
                    <img src={template4} alt="Template 4" />
                    <img src={template5} alt="Template 5" />
                    <img src={template6} alt="Template 6" />
                </div>
            </div>
            <button className="view-all-btn">View All Templates</button>
        </section>
    );
};

export default TemplateSection;
