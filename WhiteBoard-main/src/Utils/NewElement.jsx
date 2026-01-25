import rough from "roughjs";
import { getStroke } from "perfect-freehand";
let gen = rough.generator();
import { TOOLS } from "../Constant";
import { getArrowCoordinates } from "./Maths";
import { ARROW_LENGTH } from "../Constant";
export let createRoughElement = (
    id,
    x1,
    y1,
    x2,
    y2,
    fill,
    stroke,
    size,
    { type }
) => {
    let newEle = {
        id,
        x1,
        y1,
        x2,
        y2,
        fill,
        stroke,
        size,
        type,
    };

    let options = {
        seed: id + 1,
        // seed cant be zero
    };
    if (fill) {
        options.fill = fill;
    }
    if (stroke) {
        options.stroke = stroke;
    }
    if (size) {
        options.strokeWidth = size;
    }

    switch (type) {
        case TOOLS.BRUSH: {
            let brush_element = {
                id,
                points: [{ x: x1, y: y1 }],
                path: new Path2D(
                    getSvgPathFromStroke(getStroke([{ x: x1, y: y1 }]))
                ),
                type,
                stroke,
            };
            return brush_element;
        }
        case TOOLS.LINE: {
            newEle.roughEle = gen.line(x1, y1, x2, y2, options);
            return newEle;
        }
        case TOOLS.RECTANGLE: {
            newEle.roughEle = gen.rectangle(x1, y1, x2 - x1, y2 - y1, options);
            return newEle;
        }
        case TOOLS.CIRCLE: {
            let centreX = (x1 + x2) / 2;
            let centreY = (y1 + y2) / 2;
            newEle.roughEle = gen.ellipse(
                centreX,
                centreY,
                Math.abs(x2 - x1),
                Math.abs(y2 - y1),
                options
            );
            return newEle;
        }
        case TOOLS.ARROW: {
            let { x3, y3, x4, y4 } = getArrowCoordinates(
                x1,
                y1,
                x2,
                y2,
                ARROW_LENGTH
            );
            newEle.roughEle = gen.linearPath(
                [
                    [x1, y1],
                    [x2, y2],
                    [x3, y3],
                    [x2, y2],
                    [x4, y4],
                ],
                options
            );
            return newEle;
        }
        case TOOLS.TEXT:
            newEle.text = ""
            return newEle


        default: {
            throw new Error("the type is not recognised element");
        }
    }
};

export function getSvgPathFromStroke(stroke) {
    if (!stroke.length) return "";

    const d = stroke.reduce(
        (acc, [x0, y0], i, arr) => {
            const [x1, y1] = arr[(i + 1) % arr.length];
            acc.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
            return acc;
        },
        ["M", ...stroke[0], "Q"]
    );

    d.push("Z");
    return d.join(" ");
}


export default createRoughElement;
