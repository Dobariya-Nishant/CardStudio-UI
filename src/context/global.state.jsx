import React, { createContext, useReducer, useState } from "react";
const initialState = {
    isCardEdit: false,
    canvasTexts: [], // <- Store all canvas text objects
};
const GlobalContext = createContext(initialState);
//export const GlobalContext = React.createContext({});
const globalReducer = (state, action) => {
    switch (action.type) {
        case "SET_CARD_EDIT":
            return { ...state, isCardEdit: action.payload };

        case "SET_CANVAS_TEXTS":
            return { ...state, canvasTexts: action.payload };

        case "ADD_CANVAS_TEXT":
            return { ...state, canvasTexts: [...state.canvasTexts, action.payload] };

        case "UPDATE_CANVAS_TEXT":
            return {
                ...state,
                canvasTexts: state.canvasTexts.map((text) =>
                    text.id === action.payload.id ? action.payload : text
                ),
            };

        default:
            return state;
    }
};
const GlobalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(globalReducer, initialState);
    const [saveCanvasTrigger, setSaveCanvasTrigger] = useState(false);
    const setCardEdit = (value) => {
        dispatch({ type: "SET_CARD_EDIT", payload: value });
    };

    const setCanvasTexts = (texts) => {
        dispatch({ type: "SET_CANVAS_TEXTS", payload: texts });
    };

    const addCanvasText = (text) => {
        dispatch({ type: "ADD_CANVAS_TEXT", payload: text });
    };

    const updateCanvasText = (text) => {
        dispatch({ type: "UPDATE_CANVAS_TEXT", payload: text });
    };

    return (
        <GlobalContext.Provider
            value={{
                isCardEdit: state.isCardEdit,
                setCardEdit,
                canvasTexts: state.canvasTexts,
                setCanvasTexts,
                addCanvasText,
                updateCanvasText,
                saveCanvasTrigger,
                setSaveCanvasTrigger,
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
};

export { GlobalContext, GlobalProvider };

// export default function GlobalStateProvider({ children }) {
//     const [isCardEdit, setCardEdit] = useState(false);

//     return (
//         <GlobalContext.Provider value={{ isCardEdit, setCardEdit }}>
//             {children}
//         </GlobalContext.Provider>
//     )
// };