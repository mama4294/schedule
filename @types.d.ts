declare module "react-visjs-timeline" {
  import * as React from "react";

  export interface TimelineProps {
    options?: any;
    items?: any;
    groups?: any;
    customTimes?: any;
    clickHandler?: (props: any) => void;
    doubleClickHandler?: (props: any) => void;
    selectHandler?: (props: any) => void;
    rangechangeHandler?: (props: any) => void;
    rangechangedHandler?: (props: any) => void;
    timechangeHandler?: (props: any) => void;
    timechangedHandler?: (props: any) => void;
  }

  export default class Timeline extends React.Component<TimelineProps> {}
}

type Operation = {
  content: string;
  start: Date;
  end?: Date;
  group: number;
};

type Equipment = {
  id: number;
  content: string;
};
