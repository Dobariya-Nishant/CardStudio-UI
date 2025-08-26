// const queries = [
//     "pattern background",
//     "pastel texture",
//     "decorative paper",
//     "cute floral background",
// ];

import React, { useState } from "react";
import { Canvas, FabricImage, IText, util } from "fabric";
import { v4 as uuidv4 } from "uuid";
import { useCard } from "../../../../context/cardContext";

import bg1 from "../../../../assets/backgrounds/1 - light purple bg.png";
import bg2 from "../../../../assets/backgrounds/2 - pastel watercolor bg.png";
import bg3 from "../../../../assets/backgrounds/3 - green watercolor bg.png";
import bg4 from "../../../../assets/backgrounds/9 - yellow wave bg.png";
import adImage from "../../../../assets/GreetingCard/ad-image.png"

const staticBackgrounds = [bg1, bg2, bg3, bg4];

const BackgroundPanel = ({ canvasRef }) => {
    // const [backgrounds, setBackgrounds] = useState([]);
    // const [loading, setLoading] = useState(true);
    // const MAX_PHOTOS_PER_QUERY = 400;
    // const PER_PAGE = 100;
    // const setCanvasBackground = (url) => {
    //     const canvas = canvasRef?.current?.getCanvas?.();
    //     if (!canvas) return;

    //     window.fabric.Image.fromURL(url, (img) => {
    //         const canvasWidth = canvas.getWidth();
    //         const canvasHeight = canvas.getHeight();
    //         img.set({
    //             selectable: false,
    //             evented: false,
    //             scaleX: canvasWidth / img.width,
    //             scaleY: canvasHeight / img.height,
    //         });
    //         canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
    //     });
    // };
    // useEffect(() => {
    //     const fetchAllPagesForQuery = async (query) => {
    //         let page = 1;
    //         let allPhotos = [];
    //         while (true) {
    //             const res = await fetch(
    //                 `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${PER_PAGE}&page=${page}`,
    //                 {
    //                     headers: {
    //                         Authorization:
    //                             "QuE5BmYydmPZt2soswYl9hhoBjU2kpCBNWGtUhkV9iRusghDxAooaJ4G",
    //                     },
    //                 }
    //             );
    //             const data = await res.json();
    //             if (!data.photos || data.photos.length === 0) break;
    //             allPhotos = allPhotos.concat(data.photos);
    //             if (!data.next_page || allPhotos.length >= MAX_PHOTOS_PER_QUERY) {
    //                 break;
    //             }
    //             page += 1;
    //         }
    //         return allPhotos.slice(0, MAX_PHOTOS_PER_QUERY);
    //     };

    //     const fetchBackgrounds = async () => {
    //         setLoading(true);
    //         try {
    //             let allUrls = [];
    //             for (const query of queries) {
    //                 const photos = await fetchAllPagesForQuery(query);
    //                 const urls = photos.map((photo) => photo.src.large);
    //                 allUrls = allUrls.concat(urls);
    //             }
    //             setBackgrounds(allUrls);
    //         } catch (error) {
    //             console.error("Error fetching backgrounds", error);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchBackgrounds();
    // }, []);

    const [backgrounds, setBackgrounds] = useState(staticBackgrounds);
    const { state, dispatch } = useCard();

    const setCanvasBackground = (url) => {
        const canvas = canvasRef?.current?.getCanvas?.();
        if (!canvas) return;

        const bgObj = canvas.getObjects().find(obj => obj?.isBackgroundImage);
        if (bgObj) {
            canvas.remove(bgObj);
        }

        FabricImage.fromURL(url).then((img) => {
            const canvasWidth = canvas.getWidth();
            const canvasHeight = canvas.getHeight();
            img.set({
                selectable: false,
                evented: false,
                scaleX: canvasWidth / img.width,
                scaleY: canvasHeight / img.height,
                left: 0,
                top: 0,
                isBackgroundImage: true,
            });
            canvas.add(img);
            //canvas.insertAt(img, 0);
            canvas.renderAll();
        });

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
    };

    return (
        <div className="background-panel">
            <div className="ad-section">
                <h3>Google and Activatree ads</h3>
                <img src={adImage} alt="Ad" className="ad-image" />
            </div>
            <h4 className="background-heading">Backgrounds</h4>
            <div className="background-grid">
                {backgrounds.map((bg, index) => (
                    <div
                        key={index}
                        className="background-thumb"
                        onClick={() => setCanvasBackground(bg)}
                    >
                        <img src={bg} alt={`bg-${index}`} />
                    </div>
                ))}
            </div>
        </div>

        // <div className="background-panel">
        //     <input
        //         type="text"
        //         className="background-search"
        //         placeholder="Search Here..."
        //     />
        //     <h4 className="background-heading">Background</h4>
        //     {loading ? (
        //         <div className="loading-text">Loading...</div>
        //     ) : (
        //         <div className="background-grid">
        //             {backgrounds.map((bg, index) => (
        //                 <div
        //                     key={index}
        //                     className="background-thumb"
        //                     onClick={() => setCanvasBackground(bg)}
        //                 >
        //                     <img src={bg} alt={`bg-${index}`} />
        //                 </div>
        //             ))}
        //         </div>
        //     )}
        // </div>
    );
};

export default BackgroundPanel;
