import { createContext, useContext, useEffect, useReducer } from "react";
// import { v4 as uuidv4 } from "uuid";
//import im from "../assets/36 1.svg";
import { useLocation } from 'react-router-dom';
const CardContext = createContext();

export function CardProvider({ children }) {
  const location = useLocation();

  // const element = {
  //   id: uuidv4(),
  //   type: "i-text",
  //   fontSize: 32,
  //   text: "Yooo welcome to the canvas 👋",
  //   color: "#fefef",
  //   fontFamily: "Arial",
  //   fill: "hsl(7, 100.00%, 50.00%)",
  //   shadowColor: "black",
  //   left: 50,
  //   top: 50,
  //   scaleX: null,
  //   scaleY: null,
  //   angle: null,
  // };

  // const element2 = {
  //   id: uuidv4(),
  //   type: "i-text",
  //   fontSize: 32,
  //   text: "second canvas 👋",
  //   color: "#fefef",
  //   fontFamily: "Arial",
  //   fill: "blue",
  //   shadowColor: "black",
  //   left: 50,
  //   top: 50,
  //   scaleX: null,
  //   scaleY: null,
  //   angle: null,
  // };

  // const element3 = {
  //   id: uuidv4(),
  //   type: "image",
  //   src: "https://cdn-icons-png.flaticon.com/512/5020/5020622.png",
  //   left: 50,
  //   top: 50,
  //   img_height: 50,
  //   img_width: 50,
  //   scaleX: 0,
  //   scaleY: 0,
  //   angle: 0,
  // };

  const initialState = {
    isCardEdit: location.pathname === "edit-card",
    cardId: null,
    // width: 623,
    // height: 753,
    width: 550,

    height: 800,
    backGround: "",
    elements: [],
  };

  // Reducer function
  function cardReducer(state, action) {
    const element = action.payload;
    switch (action.type) {
      case "CHANGE_TEMPLATE":
        return {
          ...state,
          cardId: action.payload.cardId,
          backGround: action.payload.backGround,
          elements: action.payload.elements,
        };
      // case "CHANGE_CANVAS_SIZE":
      //   return {
      //     ...state,
      //     width: action.payload.width ?? 623,
      //     height: action.payload.height ?? 753,
      //   };
      case "CHANGE_MODE":
        return {
          ...state,
          isCardEdit: action.payload.isCardEdit ?? false,
        };
      // case "CHANGE_TEMPLATE":
      //   return {
      //     ...state,
      //     cardId: action.payload.cardId,
      //     backGround: action.payload.backGround,
      //     elements: action.payload.elements,
      //   };

      case "ADD_ELEMENT":
        return {
          ...state,
          elements: state.elements.push(element),
        };

      case "EDIT_ELEMENT":
        const elementUpdate = {
          id: element?.id,
          ...(element?.type && { type: element?.type }),
          ...(element?.fill && { fill: element?.fill }),
          ...(element?.text && { text: element?.text }),
          ...(element?.fontSize && { fontSize: element?.fontSize }),
          ...(element?.fontFamily && { fontFamily: element?.fontFamily }),
          ...(element?.src && { src: element?.src }),
          ...(element?.img_width && { img_width: element?.img_width }),
          ...(element?.img_height && { img_height: element?.img_height }),
          ...(element?.left && { left: element?.left }),
          ...(element?.top && { top: element?.top }),
          ...(element?.angle && { angle: element?.angle }),
          ...(element?.scaleX && { scaleX: element?.scaleX }),
          ...(element?.scaleY && { scaleY: element?.scaleY }),
        };
        const index = state?.elements?.findIndex((el) => el?.id === element.id);
        if (index > -1) {
          state.elements[index] = elementUpdate;
        } else {
          state.elements.push(elementUpdate);
        }
        return { ...state };

      case "REMOVE_ELEMENT":
        return {
          ...state,
          elements: state?.elements?.filter((el) => el?.id !== action.payload),
        };

      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(cardReducer, initialState);

  async function getCard(signal) {
    return {
      cardId: null,
      backGround: null,
      elements: [],
    };
  }

  useEffect(() => {
    const controller = new AbortController();

    getCard(controller.signal);

    return () => {
      controller.abort();
    };
  }, [state.cardId]);

  return (
    <CardContext.Provider value={{ state, dispatch }}>
      {children}
    </CardContext.Provider>
  );
}

// Custom hook to use context easily
export function useCard() {
  const context = useContext(CardContext);
  if (!context) throw new Error("useCard must be used within a CardProvider");
  return context;
}
