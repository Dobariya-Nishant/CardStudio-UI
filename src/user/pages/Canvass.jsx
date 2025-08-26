import { useState, useEffect, useImperativeHandle, forwardRef, useRef } from "react";
import { useCard } from "../../context/cardContext";
import { Canvas, FabricImage, IText, util } from "fabric"; //FabricObject
import { v4 as uuidv4 } from "uuid";

const Canvass = forwardRef((props, ref) => {

  const { state, dispatch } = useCard();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!state) return;
    const canvas = new Canvas("canvas", {
      width: state.width,
      height: state.height,
      backgroundColor: "#fff",
    });

    canvasRef.current = canvas;

    canvas.on('mouse:down', (e) => {
      if (e.target) {
        canvas.setActiveObject(e.target);
      }
    });

    FabricImage.fromURL(state?.backGround).then((img) => {
      img.scaleToWidth(canvas.width);
      img.scaleToHeight(canvas.height);
      //canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
      canvas.backgroundImage = img;
      canvas.renderAll();
    });

    // FabricImage.fromURL(state?.backGround).then((img) => {
    //   img.scaleToWidth(canvas.width);
    //   img.scaleToHeight(canvas.height);
    //   img.set({ selectable: false, }); // Optional: If you don't want user to move background
    //   canvas.add(img); // ✅ Now it becomes a normal object
    //   canvas.sendToBack(img); // Optional: Set image at bottom when loaded
    //   canvas.renderAll();
    // });

    if (!state?.elements) return

    for (const element of state?.elements) {
      if (element.type === "i-text") {
        const text = new IText(element?.text, {
          id: element?.id ?? uuidv4(),
          ...(element?.left && { left: element?.left }),
          ...(element?.top && { top: element?.top }),
          ...(element?.fontSize && { fontSize: element?.fontSize }),
          ...(element?.fill && { fill: element?.fill }),
          ...(element?.fontFamily && { fontFamily: element?.fontFamily }),
          ...(element?.angle && { angle: element?.angle }),
          ...(element?.scaleX && { scaleX: element?.scaleX }),
          ...(element?.scaleY && { scaleY: element?.scaleY }),
        });
        canvas.add(text);
      }
      if (element.type === "image") {
        FabricImage.fromURL(element?.src).then((img) => {
          img.scaleToWidth(element?.img_width);
          img.scaleToHeight(element?.img_height);
          img.set({
            id: element?.id ?? uuidv4(),
            ...(element?.src && { src: element?.src }),
            ...(element?.img_width && { img_width: element?.img_width }),
            ...(element?.img_height && { img_height: element?.img_height }),
            ...(element?.left && { left: element?.left }),
            ...(element?.top && { top: element?.top }),
            ...(element?.angle && { angle: element?.angle }),
            ...(element?.scaleX && { scaleX: element?.scaleX }),
            ...(element?.scaleY && { scaleY: element?.scaleY }),
          });
          canvas.add(img);
        });
      }
    }

    canvas.on("object:modified", (e) => {
      const obj = e.target;
      dispatch({ type: "EDIT_ELEMENT", payload: obj });
    });

    return () => {
      canvas.dispose();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    getCanvas: () => canvasRef.current,
    getActiveObject: () => canvasRef.current?.getActiveObject?.(),
    // getActiveObject: () => {
    //   return canvasRef.current?.getActiveObject();
    // },

    changeFont: (fontName) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        activeObject.set("fontFamily", fontName);
        canvas.renderAll();
      }
    },

    addTextToCanvas: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const text = new IText("add text", {
        left: 100,
        top: 100,
        fontSize: 24,
        fill: "#000000",
        fontFamily: "Arial",
        //fontFamily: props.selectedFont || "Arial",
        // underline: true,
      });


      // text.on('mousedown', () => { window.open("https://www.instagram.com/cricketgullyofficial/p/DH0QloVhcy6/", '_blank'); }) 

      canvas.add(text);
      canvas.setActiveObject(text);
      canvas.renderAll();
    },

    changeFont: (fontName) => {
      const canvas = canvasRef.current;
      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        activeObject.set("fontFamily", fontName);
        canvas.renderAll();
      }
    },

    updateFontSize: (change) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        const newSize = (activeObject.fontSize || 24) + change;
        activeObject.set("fontSize", newSize);
        canvas.renderAll();
      }
    },

    toggleStyle: (style) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        if (style === "bold") {
          activeObject.set("fontWeight", activeObject.fontWeight === "bold" ? "normal" : "bold");
        }
        if (style === "italic") {
          activeObject.set("fontStyle", activeObject.fontStyle === "italic" ? "normal" : "italic");
        }
        if (style === "underline") {
          activeObject.set("underline", !activeObject.underline);
        }
        if (style === "strike") {
          activeObject.set("linethrough", !activeObject.linethrough);
        }
        canvas.renderAll();
      }
    },

    toggleCase: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        const currentText = activeObject.text;
        if (currentText === currentText.toUpperCase()) {
          activeObject.set("text", currentText.toLowerCase());
        } else {
          activeObject.set("text", currentText.toUpperCase());
        }

        canvas.renderAll();
      }
    },

    cycleTextAlign: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        const alignments = ["left", "center", "right", "justify"];
        const currentAlign = activeObject.textAlign || "left";
        const currentIndex = alignments.indexOf(currentAlign);
        const nextAlign = alignments[(currentIndex + 1) % alignments.length];

        activeObject.set("textAlign", nextAlign);
        canvas.renderAll();
      }
    },

    toggleSpacing: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        let currentChar = activeObject.charSpacing || 0;
        currentChar += 10;
        if (currentChar > 500) currentChar = 0;
        activeObject.set("charSpacing", currentChar);
        canvas.renderAll();
      }
    },

    changeColor: (color) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === "i-text") {
        activeObject.set("fill", color);
        canvas.renderAll();
      }
    },

    setOpacity: (opacityValue) => {
      const canvas = canvasRef.current;
      const activeObject = canvas.getActiveObject();

      if (activeObject) {
        activeObject.set("opacity", opacityValue);
        canvas.renderAll();
      }
    },

    bringToFront: () => {
      const canvas = canvasRef.current;
      const active = canvas?.getActiveObject();
      if (active) {
        canvas.remove(active);
        canvas._objects.push(active);
        canvas.setActiveObject(active);
        canvas.renderAll();
      }
    },

    bringForward: () => {
      const canvas = canvasRef.current;
      const active = canvas?.getActiveObject();
      if (!active) return;
      const objects = canvas._objects;
      const index = objects.indexOf(active);
      if (index !== -1 && index < objects.length - 1) {
        objects.splice(index, 1);
        objects.splice(index + 1, 0, active);
        canvas.setActiveObject(active);
        canvas.renderAll();
      }
    },

    sendBackward: () => {
      const canvas = canvasRef.current;
      const active = canvas?.getActiveObject();
      if (!active) return;
      const objects = canvas._objects;
      const index = objects.indexOf(active);
      if (index > 0) {
        objects.splice(index, 1);
        objects.splice(index - 1, 0, active);
        canvas.setActiveObject(active);
        canvas.renderAll();
      }
    },

    sendToBack: () => {
      const canvas = canvasRef.current;
      const active = canvas?.getActiveObject();
      if (active) {
        canvas.remove(active);
        canvas._objects.unshift(active);
        canvas.renderAll();
      }
    },

    duplicateActiveText: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const activeObject = canvas.getActiveObject();
      if (activeObject && activeObject.type === 'i-text') {
        const { type, ...props } = activeObject.toObject();
        const cloned = new IText(props.text, {
          ...props,
          left: activeObject.left + 20,
          top: activeObject.top + 20,
        });
        canvas.add(cloned);
        canvas.setActiveObject(cloned);
        canvas.renderAll();
      }
    },
  }));

  const fabricUtils = {
    animate: util?.animate,
    easing: util?.ease
  };

  const handleReplaceLandingImage = (e) => {
    const canvas = canvasRef.current;
    const file = e.target.files[0];

    if (!canvas || !file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;

      const oldImage = canvas.getObjects().find(obj => obj.customId === 'landing-image');
      if (!oldImage) return;

      const { left, top, scaleX, scaleY } = oldImage;

      canvas.remove(oldImage);

      FabricImage.fromURL(dataUrl).then((newImg) => {
        newImg.set({
          left: 650,
          top: 400,
          scaleX: 0.5,
          scaleY: 0.5,
          selectable: true,
          hasControls: true,
          hasBorders: true,
          hoverCursor: 'pointer',
        });
        newImg.customId = 'landing-image';

        newImg.on('mousedown', () => {
          document.getElementById('replaceImageInput').click();
        });

        canvas.add(newImg);
        canvas.setActiveObject(newImg);
        canvas.renderAll();
      });
    };

    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleReplaceSecondImage = (e) => {
    const canvas = canvasRef.current;
    const file = e.target.files[0];
    if (!canvas || !file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;

      const oldImage = canvas.getObjects().find(obj => obj.customId === 'second-image');
      if (!oldImage) return;

      const { left, top, scaleX, scaleY } = oldImage;

      canvas.remove(oldImage);

      FabricImage.fromURL(dataUrl).then((newImg) => {
        newImg.set({
          left: 150,
          top: 1070,
          scaleX: 0.7,
          scaleY: 0.7,
          selectable: true,
          hasControls: true,
          hasBorders: true,
          hoverCursor: 'pointer',
        });

        newImg.customId = 'second-image';

        newImg.on('mousedown', () => {
          document.getElementById('replaceSecondImageInput').click();
        });

        canvas.add(newImg);
        canvas.setActiveObject(newImg);
        canvas.renderAll();
      });
    };

    reader.readAsDataURL(file);
    e.target.value = '';
  };


  return (
    <div className=""
    //style={{ marginLeft: "25%", marginTop: "10px", }}
    >
      <input
        type="file"
        id="replaceImageInput"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleReplaceLandingImage}
      />
      <input
        type="file"
        accept="image/*"
        id="replaceSecondImageInput"
        style={{ display: 'none' }}
        onChange={handleReplaceSecondImage}
      />

      <div className="canvas-container-wrapper">
        <canvas id="canvas" width={state?.width} height={state?.height} />
      </div>
    </div>
  );
});

export default Canvass;