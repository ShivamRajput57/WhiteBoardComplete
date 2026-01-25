import React, { use, useContext, useEffect, useLayoutEffect } from "react";
import rough from "roughjs";
import { useRef } from "react";
import classes from "./Board.module.css";
import BoardContext from "../../Store/Board-context";
import { TOOLS } from "../../Constant";
import ToolBoxContext from "../../Store/ToolBox-Context";
import { ACTION_STATES } from "../../Constant";
const Board = () => {
    let canvaRef = useRef();
    let textAreaRef = useRef();
    let {
        element,
        handleMouseDown,
        actionState,
        handleMouseMove,
        handleMouseUp,
        textAreaBlurHandle,
        undo,
        redo,
    } = useContext(BoardContext);
    let { toolBoxState } = useContext(ToolBoxContext);
    useEffect(() => {
        let canva = canvaRef.current;
        canva.width = window.innerWidth;
        canva.height = window.innerHeight;
    }, []);
    useLayoutEffect(() => {
        let canva = canvaRef.current;
        const context = canva.getContext("2d");
        context.save();
        const roughCanvas = rough.canvas(canva);
        // console.log("board ele", element);
        element.forEach((ele) => {
            switch (ele.type) {
                case TOOLS.LINE:
                case TOOLS.CIRCLE:
                case TOOLS.RECTANGLE:
                case TOOLS.ARROW:
                    {
                        console.log(ele);
                        console.log("drawn");
                        roughCanvas.draw(ele.roughEle);
                    }
                    break;
                case TOOLS.BRUSH:
                    context.fillStyle = ele.stroke;
                    context.fill(ele.path);
                    context.restore();
                    break;
                case TOOLS.TEXT:
                    context.textBaseline = "top";
                    context.font = `${ele.size}px Delius`;
                    context.fillStyle = ele.stroke;
                    const maxWidth = window.innerWidth - ele.x1 - 10;
                    const lineHeight = ele.size * 1.2;
                    wrapText(
                        context,
                        ele.text || "",
                        ele.x1,
                        ele.y1,
                        maxWidth,
                        lineHeight
                    );
                    context.restore();

                    break;
                default:
                    throw new Error("element not recogined board");
            }
        });
        return () => {
            context.clearRect(0, 0, canva.width, canva.height);
        };
    }, [element]);

    useEffect(() => {
        const textarea = textAreaRef.current;
        if (actionState == ACTION_STATES.WRITING) {
            setTimeout(() => {
                textarea.focus();
            }, 0);
        }
    }, [actionState]);

    useEffect(()=>{
        function handleKeyDown(event){
            if(event.ctrlKey && event.key === 'z'){
                event.preventDefault();
                undo();
            }else if(event.ctrlKey && event.key === 'y'){
                event.preventDefault();
                redo();
            }


        }
        document.addEventListener("keydown",handleKeyDown)
        return()=>{
            document.removeEventListener("keydown",handleKeyDown)

        }
    },[undo,redo]);









    let OnMouseDown = (event) => {
        handleMouseDown(event, toolBoxState);
    };

    let OnMouseMove = (event) => {
        // console.log("mouse move");
        handleMouseMove(event);
    };

    let OnMouseUp = (event) => {
        //handleMouseUp(event)
        handleMouseUp(event);
    };

    let handleTextAreaChange = (event) => {
        const textarea = event.target;
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    };

    const wrapText = (context, text, x, y, maxWidth, lineHeight) => {
        const words = text.split(" ");
        let line = "";
        let lineNumber = 0;

        words.forEach((word) => {
            const testLine = line + word + " ";
            const metrics = context.measureText(testLine);
            const testWidth = metrics.width;

            if (testWidth > maxWidth && line) {
                context.fillText(line, x, y + lineNumber * lineHeight);
                line = word + " ";
                lineNumber++;
            } else {
                line = testLine;
            }
        });
        context.fillText(line, x, y + lineNumber * lineHeight);
    };

    return (
        <>
            {actionState == ACTION_STATES.WRITING && (
                <textarea
                    ref={textAreaRef}
                    className={classes.textArea}
                    typeof="text"
                    style={{
                        top: element[element.length - 1].y1,
                        left: element[element.length - 1].x1,
                        fontSize: `${element[element.length - 1]?.size}px`,
                        color: element[element.length - 1]?.stroke,
                        fontFamily: "'Delius', cursive",
                        minHeight: "30px",
                        width:
                            "calc(100% - " +
                            element[element.length - 1].x1 +
                            "px)",
                    }}
                    onChange={handleTextAreaChange}
                    onBlur={(event) => {
                        textAreaBlurHandle(event.target.value);
                    }}
                ></textarea>
            )}
            <canvas
                ref={canvaRef}
                id="board-canvas"
                onMouseDown={OnMouseDown}
                onMouseMove={OnMouseMove}
                onMouseUp={OnMouseUp}
            ></canvas>
        </>
    );
};

export default Board;
