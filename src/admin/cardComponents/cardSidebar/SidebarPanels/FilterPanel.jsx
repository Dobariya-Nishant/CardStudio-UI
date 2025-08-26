import React from "react";
import { filters } from "fabric";

const FilterPanel = ({ canvas, selectedObject }) => {
  const handleFilterClick = (filterName) => {
    if (!canvas) return;

    const selectedObject = canvas.getActiveObject();

    if (!selectedObject || selectedObject.type !== "image") {
      console.log("Please select an image on the canvas.");
      return;
    }

    selectedObject.filters = [];

    switch (filterName) {
      case "Natural":
        selectedObject.filters[0] = new filters.Brightness({
          brightness: 0.05,
        });
        break;
      case "Warm":
        selectedObject.filters[1] = new filters.Sepia();
        break;
      case "Cool":
        selectedObject.filters[2] = new filters.Contrast({ contrast: 0.1 });
        break;
      case "Vivid":
        selectedObject.filters[3] = new filters.Saturation({ saturation: 0.3 });
        break;
      case "Soft":
        selectedObject.filters[4] = new filters.Blur({ blur: 0.1 });
        break;
      case "Vintage":
        selectedObject.filters[5] = new filters.Brownie();
        break;
      case "Mono":
        selectedObject.filters[6] = new filters.Grayscale();
        break;
      case "Color Pop":
        selectedObject.filters[7] = new filters.Saturation({ saturation: 0.6 });
        break;
      case "None":
        break;
      default:
        break;
    }

    selectedObject.applyFilters();
    canvas.requestRenderAll();
  };

  return (
    <div className="filter-sidebar">
      <div className="filter-none" onClick={() => handleFilterClick("None")}>
        <div className="filter-none-icon">
          <span className="circle">
            <span className="slash">/</span>
          </span>
          <p>None</p>
        </div>
      </div>
      <div className="filter-options">
        {[
          "Natural",
          "Warm",
          "Cool",
          "Vivid",
          "Soft",
          "Vintage",
          "Mono",
          "Color Pop",
        ].map((filter) => (
          <div
            key={filter}
            className="filter-option"
            onClick={() => handleFilterClick(filter)}
          >
            <span className="filter-name">{filter}</span>
            <span className="arrow">⌃</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterPanel;
