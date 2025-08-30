import * as React from "react";
import { Stack } from "@fluentui/react";
import Timeline from "react-visjs-timeline";
import useSearch from "./hooks/useSearch";
import Search from "./components/Search";

export default function TimelineContainer() {
  const { equipment, operations, handleChange, search } = useSearch();

  const options = {
    width: "100%",
    height: "300px",
    stack: false,
    showMajorLabels: true,
    showCurrentTime: true,
    zoomMin: 1000000,
    type: "range",
    showTooltips: true,
    orientation: "top",
    // zoomKey: "ctrlKey",
    loadingScreenTemplate: () => {
      return "<h1>Loading...</h1>";
    },
    format: {
      minorLabels: {
        minute: "h:mma",
        hour: "ha",
      },
    },
  };

  return (
    <Stack
      tokens={{ childrenGap: 24 }}
      styles={{ root: { maxWidth: 900, margin: "0 auto", padding: 32 } }}
    >
      <div
        style={{
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          borderRadius: 8,
          padding: 24,
          background: "#fff",
        }}
      >
        <Search value={search} onChange={handleChange} />
      </div>
      <div
        style={{
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          borderRadius: 8,
          padding: 24,
          background: "#fff",
        }}
      >
        <Timeline options={options} items={operations} groups={equipment} />
      </div>
    </Stack>
  );
}
