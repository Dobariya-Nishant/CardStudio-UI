import React from 'react';
import { filters } from 'fabric';
import Filterdropdown from '../../../../assets/GreetingCard/filterdropdown.png';
import None from '../../../../assets/GreetingCard/None.png';

const filterPresets = {
    Natural: [{ type: 'Brightness', value: 10 }, { type: 'Contrast', value: 5 }],
    Warm: [{ type: 'Brightness', value: 15 }, { type: 'Saturation', value: 20 }],
    Cool: [{ type: 'Saturation', value: -10 }, { type: 'Contrast', value: 10 }],
    Vivid: [{ type: 'Brightness', value: 20 }, { type: 'Contrast', value: 25 }, { type: 'Saturation', value: 30 }],
    Soft: [{ type: 'Brightness', value: 10 }, { type: 'Contrast', value: -10 }],
    Vintage: [{ type: 'Tint', value: 30 }],
    Mono: [{ type: 'Saturation', value: -100 }],
    "Color Pop": [{ type: 'Saturation', value: 50 }, { type: 'Contrast', value: 15 }],
};

const FilterPanel = ({ canvasRef, imageRef }) => {
    const applyPreset = (presetName) => {
        if (!canvasRef?.current || !imageRef) return;

        imageRef.filters = [];

        const filtersToApply = filterPresets[presetName] || [];
        for (const f of filtersToApply) {
            switch (f.type) {
                case 'Brightness':
                    imageRef.filters.push(new filters.Brightness({ brightness: f.value / 100 }));
                    break;
                case 'Contrast':
                    imageRef.filters.push(new filters.Contrast({ contrast: f.value / 100 }));
                    break;
                case 'Saturation':
                    imageRef.filters.push(new filters.Saturation({ saturation: f.value / 100 }));
                    break;
                case 'Tint':
                    imageRef.filters.push(new filters.BlendColor({
                        color: '#964B00',
                        mode: 'tint',
                        alpha: Math.abs(f.value / 100)
                    }));
                    break;
                default:
                    break;
            }
        }

        imageRef.applyFilters();
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };

    const clearFilters = () => {
        if (!canvasRef?.current || !imageRef) return;
        imageRef.filters = [];
        imageRef.applyFilters();
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };

    return (
        <div className="filter-panel">
            <h4 className="heading">Filter</h4>
            <div className="filter-none" onClick={clearFilters}>
                <div className="filter-icon"><img src={None} alt="None" /></div>
                <p>None</p>
            </div>
            <div className="filter-categories">
                {Object.keys(filterPresets).map((category) => (
                    <div className="filter-category" key={category} onClick={() => applyPreset(category)}>
                        <span>{category}</span>
                        <span className="arrow-dropdown">
                            <img src={Filterdropdown} alt="filterdropdown" />
                        </span>
                    </div>
                ))}
            </div>
        </div>
        // <div className="filter-panel">
        //     <h4 className="heading">Filter</h4>
        //     <div className="filter-none">
        //         <div className="filter-icon"><img src={None} alt="None" /></div>
        //         <p>None</p>
        //     </div>
        //     <div className="filter-categories">
        //         {["Natural", "Warm", "Cool", "Vivid", "Soft", "Vintage", "Mono", "Color Pop"].map((category) => (
        //             <div className="filter-category" key={category}>
        //                 <span>{category}</span>
        //                 <span className="arrow-dropdown"><img src={Filterdropdown} alt="filterdropdown" /></span>
        //             </div>
        //         ))}
        //     </div>
        // </div>
    );
};

export default FilterPanel;
