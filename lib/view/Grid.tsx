import { Component } from "react";

import * as Coordinate from "../math/Coordinate.ts";
import { type CanvasSettings } from "../model/gen/view_pb.ts";

interface GridProps {
  canvasSettings: CanvasSettings;
}

export class Grid extends Component<GridProps> {
  constructor(props: GridProps) {
    super(props);
  }

  render() {
    const cs = this.props.canvasSettings;
    if (cs.disableGrid) {
      return <></>;
    }
    if (cs.gridXOffset < 0 || cs.gridXOffset >= 1) {
      throw new Error("grid_x_offset must be in the range of [0, 1)");
    }
    if (cs.gridYOffset < 0 || cs.gridYOffset >= 1) {
      throw new Error("grid_y_offset must be in the range of [0, 1)");
    }
    const u = cs.unitLength;
    const inhSys: Coordinate.CoordinateSystem = {
      xOffset: cs.xOffset * u,
      yOffset: cs.yOffset * u,
      unitLength: u,
    };
    const topLeftScr: Coordinate.Coordinate = new Coordinate.Coordinate(0, 0);
    const bottomRightScr: Coordinate.Coordinate = new Coordinate.Coordinate(
      cs.width * u,
      cs.height * u,
    );
    const transformer: Coordinate.Transformer = new Coordinate.Transformer(
      inhSys,
      Coordinate.screen,
    );
    const topLeftInh = transformer.transform(topLeftScr);
    const bottomRightInh = transformer.transform(bottomRightScr);
    const topLeftInhFloorOffset = {
      x: Math.floor(topLeftInh.x) - 1 + cs.gridXOffset,
      y: Math.floor(topLeftInh.y) - 1 + cs.gridYOffset,
    };
    const bottomRightInhFloorOffset = {
      x: Math.ceil(bottomRightInh.x) + cs.gridXOffset,
      y: Math.ceil(bottomRightInh.y) + cs.gridYOffset,
    };
    const xsInh = Array.from(
      { length: bottomRightInhFloorOffset.x - topLeftInhFloorOffset.x + 1 },
      (_, i) => {
        return topLeftInhFloorOffset.x + i + 1;
      },
    );
    const ysInh = Array.from(
      { length: bottomRightInhFloorOffset.y - topLeftInhFloorOffset.y + 1 },
      (_, i) => {
        return topLeftInhFloorOffset.y + i + 1;
      },
    );

    const gridStyle = cs.gridStyle!;
    const stroke = gridStyle.stroke || undefined;
    const fill = gridStyle.fill || undefined;
    const strokeWidth = gridStyle.strokeWidth
      ? transformer.tss(gridStyle.strokeWidth)
      : undefined;
    const opacity = gridStyle.opacity;

    return (
      <>
        {xsInh.map((xInh, _i, _a) => {
          const xScr = transformer.tsx(xInh);
          return (
            <line
              x1={xScr}
              y1={topLeftScr.y}
              x2={xScr}
              y2={bottomRightScr.y}
              stroke={stroke}
              fill={fill}
              strokeWidth={strokeWidth}
              strokeDasharray="1 4"
              opacity={opacity}
            ></line>
          );
        })}
        {ysInh.map((yInh, _i, _a) => {
          const yScr = transformer.tsy(yInh);
          return (
            <line
              y1={yScr}
              x1={topLeftScr.x}
              y2={yScr}
              x2={bottomRightScr.x}
              stroke={stroke}
              fill={fill}
              strokeWidth={strokeWidth}
              strokeDasharray="1 4"
              opacity={opacity}
            ></line>
          );
        })}
      </>
    );
  }
}
