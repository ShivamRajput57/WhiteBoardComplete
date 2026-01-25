import { useReducer } from "react";

import { ACTION_STATES, TOOLS } from "../Constant";
import { COLORS } from "../Constant";
import { TOOLBOX_ACTIONS } from "../Constant";

import ToolBoxContext from "../Store/ToolBox-Context";

let toolBoxReducer = (state, action) => {
    switch (action.type) {
        case TOOLBOX_ACTIONS.CHANGE_STROKE: {
            let newState = { ...state };
            newState[action.payload.tool].stroke = action.payload.newStroke;
            return newState;
        }
        case TOOLBOX_ACTIONS.CHANGE_FILL: {
            let newState = { ...state };
            newState[action.payload.tool].fill = action.payload.newFill;
            return newState;
        }
        case TOOLBOX_ACTIONS.CHANGE_SIZE: {
            let newState = { ...state };
            newState[action.payload.tool].size = action.payload.newSize;
            return newState;
        }
        default: {
            return state;
        }
    }
};

let toolBoxInitalState = {
    [TOOLS.BRUSH]: {
        stroke: COLORS.BLACK,
    },

    [TOOLS.LINE]: {
        stroke: COLORS.BLACK,
        size: 1,
    },
    [TOOLS.RECTANGLE]: {
        stroke: COLORS.BLACK,
        size: 1,
        fill: null,
    },
    [TOOLS.CIRCLE]: {
        stroke: COLORS.BLACK,
        size: 1,
        fill: null,
    },
    [TOOLS.ARROW]: {
        stroke: COLORS.BLACK,
        size: 1,
    },
    [TOOLS.TEXT]: {
        stroke: COLORS.BLACK,
        size: 16,
    }
};

const ToolBoxProvider = ({ children }) => {
    let [toolBoxState, dispatchToolBoxAction] = useReducer(
        toolBoxReducer,
        toolBoxInitalState
    );

    let handelChangeStrokeColors = (tool, newStroke) => {
        dispatchToolBoxAction({
            type: TOOLBOX_ACTIONS.CHANGE_STROKE,
            payload: {
                tool,
                newStroke,
            },
        });
    };
    let handelChangeFillColors = (tool, newFill) => {
        dispatchToolBoxAction({
            type: TOOLBOX_ACTIONS.CHANGE_FILL,
            payload: {
                tool,
                newFill,
            },
        });
    };

    let handleBrushSize = (tool, newSize) => {
        dispatchToolBoxAction({
            type: TOOLBOX_ACTIONS.CHANGE_SIZE,
            payload: {
                tool,
                newSize,
            },
        });
    };

    let toolBoxValue = {
        toolBoxState,
        handelChangeStrokeColors,
        handelChangeFillColors,
        handleBrushSize,
    };

    return (
        <ToolBoxContext.Provider value={toolBoxValue}>
            {children}
        </ToolBoxContext.Provider>
    );
};

export default ToolBoxProvider;
