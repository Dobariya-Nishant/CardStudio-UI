import { useState } from "react";
import Shadows from "../../../../assets/GreetingCard/Shadows.png";
import Duotone from "../../../../assets/GreetingCard/Duotone.png";
import Blur from "../../../../assets/GreetingCard/Blur.png";
import AutoFocus from "../../../../assets/GreetingCard/AutoFocus.png";
import FaceRetouch from "../../../../assets/GreetingCard/FaceRetouch.png";
import { filters } from "fabric";

const filterMap = {
  Brightness: (v) => new filters.Brightness({ brightness: v / 100 }),
  Contrast: (v) => new filters.Contrast({ contrast: v / 100 }),
  Saturation: (v) => new filters.Saturation({ saturation: v / 100 }),
  Exposure: (v) => new filters.Brightness({ brightness: v / 100 }),
  Tint: (v) =>
    new filters.BlendColor({
      color: "#00f",
      mode: "tint",
      alpha: Math.abs(v / 100),
    }),
  Temperature: (v) => new filters.HueRotation({ rotation: v / 100 }),
  "Gaussian Blur": (v) => new filters.Blur({ blur: Math.abs(v) / 100 }),
};

const effectMap = {
  Shadows: (obj) => {
    obj.shadow = obj.shadow
      ? null
      : {
          color: "rgba(0, 0, 0, 0.6)",
          blur: 10,
          offsetX: 10,
          offsetY: 10,
        };
  },
  Duotone: (obj) =>
    toggleFilter(
      obj,
      0,
      new filters.BlendColor({
        color: "#552288",
        mode: "multiply",
        alpha: 0.6,
      })
    ),
  Blur: (obj) => toggleFilter(obj, 1, new filters.Blur({ blur: 0.3 })),
  "Auto Focus": (obj) => {
    toggleFilter(obj, 2, new filters.Blur({ blur: 0.6 }));
    toggleFilter(obj, 3, new filters.Contrast({ contrast: 0.4 }));
  },
  "Face Retouch": (obj) => {
    toggleFilter(obj, 4, new filters.Saturation({ saturation: 0.3 }));
    toggleFilter(obj, 5, new filters.Brightness({ brightness: 0.2 }));
  },
};

// helper fn to toggle filter at specific index
const toggleFilter = (obj, index, filterInstance) => {
  if (!obj.filters) obj.filters = [];
  obj.filters[index] = obj.filters[index] ? null : filterInstance;
};

const EditPanel = ({ canvas }) => {
  const [filterValues, setFilterValues] = useState(
    Object.keys(filterMap).reduce((acc, key) => ({ ...acc, [key]: 0 }), {})
  );

  const applyEffect = (type) => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (!activeObj || activeObj.type !== "image") {
      alert("Select an image to apply effects.");
      return;
    }

    effectMap[type]?.(activeObj);
    activeObj.applyFilters();
    canvas.renderAll();
  };

  const applyFilter = (type, value) => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (!activeObj || activeObj.type !== "image") {
      alert("Select an image to apply effects.");
      return;
    }

    setFilterValues((prev) => ({ ...prev, [type]: value }));

    if (!activeObj.filters) activeObj.filters = [];

    // use filter index based on filterMap ordering
    const filterIndex = Object.keys(filterMap).indexOf(type);
    activeObj.filters[filterIndex] =
      value !== 0 ? filterMap[type](value) : null;

    activeObj.applyFilters();
    canvas.renderAll();
  };

  return (
    <div className="effects-panel">
      <div className="effect-section">
        <h5>Effect</h5>
        <div className="effect-icons">
          {Object.keys(effectMap).map((label) => (
            <div
              key={label}
              className="effect-icon"
              onClick={() => applyEffect(label)}
            >
              <img
                src={
                  {
                    Shadows,
                    Duotone,
                    Blur,
                    "Auto Focus": AutoFocus,
                    "Face Retouch": FaceRetouch,
                  }[label]
                }
                alt={label}
              />
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="adjustment-section">
        <h5>Adjustment</h5>
        {Object.keys(filterValues).map((label) => (
          <div className="slider-group" key={label}>
            <label className="slider-label">{label}</label>
            <div className="slider-wrapper">
              <input
                type="range"
                min="-100"
                max="100"
                value={filterValues[label]}
                onChange={(e) =>
                  applyFilter(label, parseInt(e.target.value, 10))
                }
              />
              <input
                type="number"
                min="-100"
                max="100"
                value={filterValues[label]}
                onChange={(e) =>
                  applyFilter(label, parseInt(e.target.value, 10))
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditPanel;
