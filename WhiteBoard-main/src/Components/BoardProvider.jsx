import React, {
    act,
    useReducer,
    useState,
    useContext,
    useCallback,
    useEffect,
} from "react";
import BoardContext from "../Store/Board-context";

import { TOOLBOX_ACTIONS, TOOLS } from "../Constant";
import { TOOL_ACTIONS } from "../Constant";
import { ACTION_STATES } from "../Constant";
import rough from "roughjs";
import NewElement from "../Utils/NewElement";
import { getSvgPathFromStroke } from "../Utils/NewElement";
import { getStroke } from "perfect-freehand";
import { isPointNearElem } from "../Utils/Maths";
import ToolBoxContext from "../Store/ToolBox-Context";
let gen = rough.generator();

let BoardReducer = (state, action) => {
    switch (action.type) {
        case TOOL_ACTIONS.CHANGE_TOOL: {
            console.log(action.payload.NewTool);
            return {
                ...state,
                activeToolItem: action.payload.NewTool,
            };
        }

        case TOOL_ACTIONS.DRAW_DOWN: {
            let { clientX, clientY, fill, stroke, size } = action.payload;
            let newEle = NewElement(
                state.element.length,
                clientX,
                clientY,
                clientX,
                clientY,
                fill,
                stroke,
                size,
                { type: state.activeToolItem },
            );

            let prevEle = state.element;
            return {
                ...state,
                actionState:
                    state.activeToolItem == TOOLS.TEXT
                        ? ACTION_STATES.WRITING
                        : ACTION_STATES.HOLDING,
                element: [...prevEle, newEle],
            };
        }
        case TOOL_ACTIONS.DRAW_MOVE: {
            let { clientX, clientY } = action.payload;

            let prevEle = [...state.element];
            let idx = state.element.length - 1;
            let { type } = prevEle[idx];
            switch (type) {
                case TOOLS.LINE:
                case TOOLS.CIRCLE:
                case TOOLS.RECTANGLE:
                case TOOLS.ARROW:
                    let { x1, y1, fill, stroke, size } = prevEle[idx];

                    let newEle = NewElement(
                        idx,
                        x1,
                        y1,
                        clientX,
                        clientY,
                        fill,
                        stroke,
                        size,
                        { type: state.activeToolItem },
                    );
                    prevEle[idx] = newEle;
                    return {
                        ...state,
                        element: prevEle,
                    };
                case TOOLS.BRUSH:
                    prevEle[idx].points = [
                        ...prevEle[idx].points,
                        { x: clientX, y: clientY },
                    ];
                    prevEle[idx].path = new Path2D(
                        getSvgPathFromStroke(getStroke(prevEle[idx].points)),
                    );
                    return {
                        ...state,
                        element: prevEle,
                    };
            }
        }
        case TOOL_ACTIONS.DRAW_UP: {
            const elementCopy = [...state.element];
            const newHistory = state.history.slice(
                0,
                state.currGlobalIndex + 1,
            );
            newHistory.push(elementCopy);

            return {
                ...state,
                history: newHistory,
                currGlobalIndex: state.currGlobalIndex + 1,
            };
        }

        case TOOL_ACTIONS.ERASE: {
            let { clientX, clientY } = action.payload;
            let newEle = [...state.element];
            newEle = newEle.filter((ele) => {
                return !isPointNearElem(ele, clientX, clientY);
            });
            console.log("erased ele", newEle);
            return {
                ...state,
                element: newEle,
            };
        }
        case TOOL_ACTIONS.ERASE_UP: {
            const elementCopy = [...state.element];
            const newHistory = state.history.slice(
                0,
                state.currGlobalIndex + 1,
            );
            newHistory.push(elementCopy);
            return {
                ...state,
                history: newHistory,
                currGlobalIndex: state.currGlobalIndex + 1,
            };
        }

        case TOOL_ACTIONS.CHANGE_TA_STATE: {
            return {
                ...state,
                actionState: action.payload.actionType,
            };
        }
        case TOOL_ACTIONS.CHANGE_TEXT: {
            const idx = state.element.length - 1;
            console.log(idx);
            const newEle = [...state.element];
            console.log("change text", newEle);
            console.log("change text", newEle[idx]);

            newEle[idx].text = action.payload.text;
            const newHistory = state.history.slice(
                0,
                state.currGlobalIndex + 1,
            );
            newHistory.push(newEle);

            return {
                ...state,
                actionState: ACTION_STATES.NONE,
                element: newEle,
                history: newHistory,
                currGlobalIndex: state.currGlobalIndex + 1,
            };
        }
        case TOOL_ACTIONS.UNDO: {
            console.log("inside the undp");
            if (state.currGlobalIndex <= 0) return state;
            return {
                ...state,
                element: state.history[state.currGlobalIndex - 1],
                currGlobalIndex: state.currGlobalIndex - 1,
            };
        }
        case TOOL_ACTIONS.REDO: {
            if (state.currGlobalIndex >= state.history.length - 1) return state;
            return {
                ...state,
                element: state.history[state.currGlobalIndex + 1],
                currGlobalIndex: state.currGlobalIndex + 1,
            };
        }
        case TOOL_ACTIONS.SET_ELEMENTS: {
            const restoredElements = action.payload.elements.map((ele) => {
                // Rebuild brush path after fetching from backend
                if (ele.type === TOOLS.BRUSH && ele.points?.length) {
                    return {
                        ...ele,
                        path: new Path2D(
                            getSvgPathFromStroke(getStroke(ele.points)),
                        ),
                    };
                }

                return ele;
            });

            return {
                ...state,
                element: restoredElements,
                history: [restoredElements],
                currGlobalIndex: 0,
            };
        }

        default: {
            return {
                ...state,
            };
        }
    }
};

let BoardIntialState = {
    activeToolItem: TOOLS.BRUSH,
    element: [],
    actionState: ACTION_STATES.NONE,
    history: [[]],
    currGlobalIndex: 0,
};

const BoardProvider = ({ children, initialElements = [] }) => {
    let [BoardState, dispatchBoardAction] = useReducer(
        BoardReducer,
        BoardIntialState,
    );
    const { toolBoxState } = useContext(ToolBoxContext);
    useEffect(() => {
        if (initialElements.length > 0) {
            dispatchBoardAction({
                type: TOOL_ACTIONS.SET_ELEMENTS,
                payload: {
                    elements: initialElements,
                },
            });
        }
    }, [initialElements]);

    let handelOnClickTools = (NewTool) => {
        dispatchBoardAction({
            type: TOOL_ACTIONS.CHANGE_TOOL,
            payload: {
                NewTool,
            },
        });
    };

    let handleMouseDown = (event, toolBoxState) => {
        if (BoardState.actionState == ACTION_STATES.WRITING) {
            return;
        }

        let { clientX, clientY } = event;
        if (BoardState.activeToolItem == TOOLS.ERASE) {
            dispatchBoardAction({
                type: TOOL_ACTIONS.CHANGE_TA_STATE,
                payload: {
                    actionType: ACTION_STATES.ERASING,
                },
            });
            // console.log("erasing down", BoardState.activeToolItem);
            return;
        }
        dispatchBoardAction({
            type: TOOL_ACTIONS.DRAW_DOWN,
            payload: {
                clientX,
                clientY,

                fill: toolBoxState[BoardState.activeToolItem]?.fill,
                stroke: toolBoxState[BoardState.activeToolItem]?.stroke,
                size: toolBoxState[BoardState.activeToolItem]?.size,
            },
        });
        //dubbing for the backend link
    };
    let handleMouseMove = (event) => {
        if (BoardState.actionState == ACTION_STATES.WRITING) {
            return;
        }

        let { clientX, clientY } = event;
        // console.log("board mouse move event", BoardState.activeToolItem);
        // console.log("board mouse move", BoardState.actionState);
        // here is the but when we are at earase tool then the state in None but it should be erasing
        if (BoardState.actionState === ACTION_STATES.HOLDING) {
            dispatchBoardAction({
                type: TOOL_ACTIONS.DRAW_MOVE,
                payload: {
                    clientX,
                    clientY,
                },
            });
        } else if (BoardState.actionState === ACTION_STATES.ERASING) {
            console.log("erasing move");
            dispatchBoardAction({
                type: TOOL_ACTIONS.ERASE,
                payload: {
                    clientX,
                    clientY,
                },
            });
        }
    };

    let handleMouseUp = (event) => {
        if (BoardState.actionState == ACTION_STATES.WRITING) {
            return;
        }
        if (BoardState.actionState == ACTION_STATES.HOLDING) {
            dispatchBoardAction({
                type: TOOL_ACTIONS.DRAW_UP,
            });
        }
        if (BoardState.actionState == ACTION_STATES.ERASING) {
            dispatchBoardAction({
                type: TOOL_ACTIONS.ERASE_UP,
            });
        }

        dispatchBoardAction({
            type: TOOL_ACTIONS.CHANGE_TA_STATE,
            payload: {
                actionType: ACTION_STATES.NONE,
            },
        });
        console.log("element state", BoardIntialState.element);
    };
    let textAreaBlurHandle = (text) => {
        dispatchBoardAction({
            type: TOOL_ACTIONS.CHANGE_TEXT,
            payload: {
                text,
            },
        });
    };

    let undoHandler = useCallback(() => {
        console.log("undo happens");
        dispatchBoardAction({
            type: TOOL_ACTIONS.UNDO,
        });
    }, []);
    let redohandler = useCallback(() => {
        dispatchBoardAction({
            type: TOOL_ACTIONS.REDO,
        });
    }, []);
    let BoardContextValue = {
        activeToolItem: BoardState.activeToolItem,
        element: BoardState.element,
        actionState: BoardState.actionState,
        handelOnClickTools,
        handleMouseDown,
        handleMouseMove,
        handleMouseUp,
        textAreaBlurHandle,
        undo: undoHandler,
        redo: redohandler,
    };

    return (
        <BoardContext.Provider value={BoardContextValue}>
            {children}
        </BoardContext.Provider>
    );
};

export default BoardProvider;
