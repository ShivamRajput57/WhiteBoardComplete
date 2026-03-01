import React, { useContext, useEffect, useRef, useState } from "react";

import cx from "classnames";
import classes from "./ToolBar.module.css";
import { FaSlash } from "react-icons/fa";
import { RiRectangleLine } from "react-icons/ri";
import { FaRegCircle } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaPaintBrush } from "react-icons/fa";
import { MdOutlineFormatColorText } from "react-icons/md";
import { FaFileDownload } from "react-icons/fa";

import { FaUndo } from "react-icons/fa";
import { FaRedo } from "react-icons/fa";

import { FaEraser } from "react-icons/fa";

import { TOOLS } from "../../Constant.jsx";
import BoardContext from "../../Store/Board-context.jsx";
const ToolBar = () => {
    let { activeToolItem, handelOnClickTools, undo, redo } =
        useContext(BoardContext);
    const [isDownloadActive, setIsDownloadActive] = useState(false);
    const [isUndoActive, setIsUndoActive] = useState(false);
    const [isRedoActive, setIsRedoActive] = useState(false);
    const downloadTimerRef = useRef(null);
    const undoTimerRef = useRef(null);
    const redoTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (downloadTimerRef.current) {
                clearTimeout(downloadTimerRef.current);
            }
            if (undoTimerRef.current) {
                clearTimeout(undoTimerRef.current);
            }
            if (redoTimerRef.current) {
                clearTimeout(redoTimerRef.current);
            }
        };
    }, []);

    let handleUndo = () => {
        setIsUndoActive(true);
        if (undoTimerRef.current) {
            clearTimeout(undoTimerRef.current);
        }
        undo();
        undoTimerRef.current = setTimeout(() => {
            setIsUndoActive(false);
        }, 350);
    };

    let handleRedo = () => {
        setIsRedoActive(true);
        if (redoTimerRef.current) {
            clearTimeout(redoTimerRef.current);
        }
        redo();
        redoTimerRef.current = setTimeout(() => {
            setIsRedoActive(false);
        }, 350);
    };

    let handleDownloadImage = () => {
        setIsDownloadActive(true);
        if (downloadTimerRef.current) {
            clearTimeout(downloadTimerRef.current);
        }

        const canvas = document.getElementById("board-canvas");

        // Create a temporary canvas with white background
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempContext = tempCanvas.getContext("2d");

        // Fill with white background
        tempContext.fillStyle = "white";
        tempContext.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

        // Draw the original canvas on top
        tempContext.drawImage(canvas, 0, 0);

        // Export the composite image
        const data = tempCanvas.toDataURL("image/jpg");
        const link = document.createElement("a");
        link.download = "whiteboard_image.jpg";
        link.href = data;
        link.click();

        downloadTimerRef.current = setTimeout(() => {
            setIsDownloadActive(false);
        }, 350);
    };

    return (
        <div className={classes.container}>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.BRUSH,
                })}
                onClick={() => handelOnClickTools(TOOLS.BRUSH)}
            >
                <FaPaintBrush />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.LINE,
                })}
                onClick={() => handelOnClickTools(TOOLS.LINE)}
            >
                <FaSlash />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.RECTANGLE,
                })}
                onClick={() => handelOnClickTools(TOOLS.RECTANGLE)}
            >
                <RiRectangleLine />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.CIRCLE,
                })}
                onClick={() => handelOnClickTools(TOOLS.CIRCLE)}
            >
                <FaRegCircle />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.ARROW,
                })}
                onClick={() => handelOnClickTools(TOOLS.ARROW)}
            >
                <FaArrowRightLong />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.ERASE,
                })}
                onClick={() => handelOnClickTools(TOOLS.ERASE)}
            >
                <FaEraser />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: activeToolItem == TOOLS.TEXT,
                })}
                onClick={() => handelOnClickTools(TOOLS.TEXT)}
            >
                <MdOutlineFormatColorText />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: isUndoActive,
                })}
                onClick={handleUndo}
                style={{ cursor: "pointer" }}
            >
                <FaUndo />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: isRedoActive,
                })}
                onClick={handleRedo}
                style={{ cursor: "pointer" }}
            >
                <FaRedo />
            </div>
            <div
                className={cx(classes.toolItem, {
                    [classes.active]: isDownloadActive,
                })}
                onClick={handleDownloadImage}
            >
                <FaFileDownload />
            </div>
        </div>
    );
};

export default ToolBar;
