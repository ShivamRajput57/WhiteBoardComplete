import classes from "./ToolBox.module.css";

import cx from "classnames";
import { TOOLS } from "../../Constant";
import { COLORS } from "../../Constant";
import { FILL_TOOL_TYPES } from "../../Constant";
import { STROKE_TOOL_TYPES } from "../../Constant";
import { SIZE_TOOL_TYPES } from "../../Constant";
import { useContext } from "react";
import BoardContext from "../../Store/Board-context";
import ToolBoxContext from "../../Store/ToolBox-Context";

const ToolBox = () => {
    const { activeToolItem } = useContext(BoardContext);
    const {
        toolBoxState,
        handelChangeStrokeColors,
        handelChangeFillColors,
        handleBrushSize,
    } = useContext(ToolBoxContext);
    const strokeColor = toolBoxState[activeToolItem]?.stroke;
    const fillColor = toolBoxState[activeToolItem]?.fill;
    const size = toolBoxState[activeToolItem]?.size;

    // Debug output
    console.log("=== ToolBox Render ===");
    console.log("activeToolItem:", activeToolItem);
    console.log("toolBoxState:", toolBoxState);
    console.log("strokeColor:", strokeColor);

    return (
        <div className={classes.container}>
            {STROKE_TOOL_TYPES.includes(activeToolItem) && (
                <div className={classes.selectOptionContainer}>
                    <div className={classes.toolBoxLabel}>Stroke Color</div>
                    <div className={classes.colorsContainer}>
                        <div>
                            <input
                                type="color"
                                value={strokeColor}
                                className={classes.colorPicker}
                                onChange={(event) => {
                                    handelChangeStrokeColors(
                                        activeToolItem,
                                        event.target.value
                                    );
                                }}
                            />
                        </div>
                        {Object.keys(COLORS).map((k) => {
                            return (
                                <div
                                    key={k}
                                    className={cx(classes.colorBox, {
                                        [classes.activeColorBox]:
                                            strokeColor === COLORS[k],
                                    })}
                                    style={{ backgroundColor: COLORS[k] }}
                                    onClick={() => {
                                        handelChangeStrokeColors(
                                            activeToolItem,
                                            COLORS[k]
                                        );
                                    }}
                                ></div>
                            );
                        })}
                    </div>
                </div>
            )}

            {FILL_TOOL_TYPES.includes(activeToolItem) && (
                <div className={classes.selectOptionContainer}>
                    <div className={classes.toolBoxLabel}>Fill Color</div>
                    <div className={classes.colorsContainer}>
                        {fillColor === null ? (
                            <div
                                className={cx(
                                    classes.colorBox,
                                    classes.noFillColorBox
                                )}
                                onClick={() => {
                                    handelChangeFillColors(
                                        activeToolItem,
                                        null
                                    );
                                }}
                            >
                                X
                            </div>
                        ) : (
                            <div>
                                <input
                                    type="color"
                                    value={fillColor}
                                    className={classes.colorPicker}
                                    onChange={(event) => {
                                        handelChangeFillColors(
                                            activeToolItem,
                                            event.target.value
                                        );
                                    }}
                                />
                            </div>
                        )}
                        <div
                            className={cx(
                                classes.colorBox,
                                classes.noFillColorBox,
                                {
                                    [classes.activeColorBox]:
                                        fillColor === null,
                                }
                            )}
                            onClick={() => {
                                handelChangeFillColors(activeToolItem, null);
                            }}
                        >
                            X
                        </div>

                        {Object.keys(COLORS).map((k) => {
                            return (
                                <div
                                    key={k}
                                    className={cx(classes.colorBox, {
                                        [classes.activeColorBox]:
                                            fillColor === COLORS[k],
                                    })}
                                    style={{ backgroundColor: COLORS[k] }}
                                    onClick={() => {
                                        handelChangeFillColors(
                                            activeToolItem,
                                            COLORS[k]
                                        );
                                    }}
                                ></div>
                            );
                        })}
                    </div>
                </div>
            )}

            {SIZE_TOOL_TYPES.includes(activeToolItem) && (
                <div className={classes.selectOptionContainer}>
                    <div className={classes.toolBoxLabel}>
                        {activeToolItem == TOOLS.TEXT
                            ? "TEXT Size"
                            : "Brush Size"}
                    </div>
                    <input
                        type="range"
                        step={1}
                        min={activeToolItem == TOOLS.TEXT ? 16 : 1}
                        max={activeToolItem == TOOLS.TEXT ? 72 : 10}
                        value={size}
                        onChange={(event) => {
                            const val = parseInt(event.target.value, 10);
                            handleBrushSize(activeToolItem, val);
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default ToolBox;
