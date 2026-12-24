import { create, fromJsonString, merge } from "@bufbuild/protobuf";

import * as modelpb from "../model/gen/model_pb.ts";
import * as viewpb from "../model/gen/view_pb.ts";
import * as ConfigError from "./ConfigError.ts";
import * as StationConfig from "./StationConfig.ts";

function defaultModel() {
  return create(modelpb.ModelSchema, {});
}

function defaultView() {
  return create(viewpb.ViewSchema, {
    settings: {
      canvasSettings: {
        unitLength: 20,
        gridXOffset: 0.5,
        gridYOffset: 0.5,
        gridStyle: {
          stroke: "grey",
          fill: "none",
        },
      },
      stationSettings: {
        concourseTrackRadius: 0.5,
        concourseTrackConnectorLength: 0.25,
        concourseStyle: {
          stroke: "black",
          strokeWidth: 0.25,
          fill: "none",
        },
        interlockingTrackRadius: 0.25,
        interlockingTrackConnectorLength: 0.1,
        interlockingStyle: {
          stroke: "black",
          strokeWidth: 0.15,
          fill: "none",
        },
        stationLineCurveRadius: 2,
        stationLineStyle: {
          stroke: "black",
          strokeWidth: 0.5,
          fill: "none",
        },
      },
    },
  });
}

function defaultStationView() {
  return create(viewpb.StationSchema, {});
}

export class Config {
  readonly model: modelpb.Model;
  readonly view: viewpb.View;
  readonly stations: Map<string, StationConfig.StationConfig>;

  private constructor(model: modelpb.Model, view: viewpb.View) {
    this.model = defaultModel();
    this.view = defaultView();
    merge(modelpb.ModelSchema, this.model, model);
    merge(viewpb.ViewSchema, this.view, view);

    const stationModelNames: string[] = this.model.stations.map((s) => {
      return s.name;
    });

    const stationViewNames: string[] = this.view.stations.map((s) => {
      return s.name;
    });

    const noViewStations = stationModelNames.filter(
      (item) => !stationViewNames.includes(item),
    );

    const noModelStations = stationViewNames.filter(
      (item) => !stationModelNames.includes(item),
    );
    if (noViewStations.length != 0) {
      throw new ConfigError.StationsWithoutViewError(noViewStations);
    }
    if (noModelStations.length != 0) {
      throw new ConfigError.StationsWithoutModelError(noModelStations);
    }
    const stations = new Map<string, [modelpb.Station, viewpb.Station]>();
    for (const s of model.stations) {
      stations.set(s.name, [s, create(viewpb.StationSchema)]);
    }
    for (const s of view.stations) {
      const merged = defaultStationView();
      merge(viewpb.StationSchema, merged, s);
      stations.get(s.name)![1] = merged;
    }
    this.stations = new Map();
    for (const [name, modelView] of stations.entries()) {
      this.stations.set(
        name,
        new StationConfig.StationConfig(modelView[0], modelView[1]),
      );
    }
  }

  public static from(modelData: string, viewData: string) {
    const m = fromJsonString(modelpb.ModelSchema, modelData);
    const v = fromJsonString(viewpb.ViewSchema, viewData);
    return new Config(m, v);
  }
}
