import { createContext } from "react";

let ToolBoxContext = createContext({
    toolBoxState: {},
    handelChangeStrokeColors:()=>{},
    handelChangeFillColors:()=>{},
    handleBrushSize:()=>{}
});
export default ToolBoxContext;
