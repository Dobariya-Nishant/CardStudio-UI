import React, { useState } from "react";
import { filters } from "fabric";
import Filterdropdown from "../../../../assets/GreetingCard/filterdropdown.png";
import None from "../../../../assets/GreetingCard/None.png";

const filterFactory = {
  Brightness: (v) => new filters.Brightness({ brightness: v / 100 }),
  Contrast: (v) => new filters.Contrast({ contrast: v / 100 }),
  Saturation: (v) => new filters.Saturation({ saturation: v / 100 }),
  Tint: (v) =>
    new filters.BlendColor({
      color: "#964B00",
      mode: "tint",
      alpha: Math.abs(v / 100),
    }),
};

const filterPresets = {
  Natural: [
    { type: "Brightness", value: 10 },
    { type: "Contrast", value: 5 },
  ],
  Warm: [
    { type: "Brightness", value: 15 },
    { type: "Saturation", value: 20 },
  ],
  Cool: [
    { type: "Saturation", value: -10 },
    { type: "Contrast", value: 10 },
  ],
  Vivid: [
    { type: "Brightness", value: 20 },
    { type: "Contrast", value: 25 },
    { type: "Saturation", value: 30 },
  ],
  Soft: [
    { type: "Brightness", value: 10 },
    { type: "Contrast", value: -10 },
  ],
  Vintage: [{ type: "Tint", value: 30 }],
  Mono: [{ type: "Saturation", value: -100 }],
  "Color Pop": [
    { type: "Saturation", value: 50 },
    { type: "Contrast", value: 15 },
  ],
};

const FilterPanel = ({ canvasRef, imageRef }) => {
  const [activePreset, setActivePreset] = useState(null);

  const renderCanvas = () => {
    if (canvasRef?.current?.renderAll) {
      canvasRef.current.renderAll();
    }
  };

  const applyPreset = (presetName) => {
    if (!canvasRef?.current || !imageRef) return;

    if (activePreset === presetName) {
      imageRef.filters = [];
      setActivePreset(null);
    } else {
      const filtersToApply = filterPresets[presetName] || [];
      imageRef.filters = filtersToApply
        .map((f) => filterFactory[f.type]?.(f.value))
        .filter(Boolean);

      setActivePreset(presetName);
    }

    imageRef.applyFilters();
    renderCanvas();
  };

  const clearFilters = () => {
    if (!canvasRef?.current || !imageRef) return;
    imageRef.filters = [];
    imageRef.applyFilters();
    setActivePreset(null);
    renderCanvas();
  };

  return (
    <div className="filter-panel">
      <h4 className="heading">Filter</h4>

      <div
        className={`filter-none ${!activePreset ? "active" : ""}`}
        onClick={clearFilters}
      >
        <div className="filter-icon">
          <img src={None} alt="None" />
        </div>
        <p>None</p>
      </div>

      <div className="filter-categories">
        {Object.keys(filterPresets).map((category) => (
          <div
            className={`filter-category ${
              activePreset === category ? "active" : ""
            }`}
            key={category}
            onClick={() => applyPreset(category)}
          >
            <span>{category}</span>
            <span className="arrow-dropdown">
              <img src={Filterdropdown} alt="filterdropdown" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterPanel;
