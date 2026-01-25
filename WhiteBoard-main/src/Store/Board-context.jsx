import { createContext } from "react";


let BoardContext = createContext({
    activeToolItem:"",
    element : [],
    actionState:"NONE",
    handelOnClickTools:()=>{},
    handleMouseDown:()=>{},
    handleMouseMove:()=>{},
    handleMouseUp:()=>{},
    textAreaBlurHandle:()=>{},
    undo:()=>{},
    redo:()=>{},
    history:[[]],
    currGlobalIndex: 0
    

})
export default BoardContext