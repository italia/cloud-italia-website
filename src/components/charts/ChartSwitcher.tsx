import type { ChartFragmentType } from "@graphql/fragment/commonFragments";
import { useId, useState } from "react";
import Chart from "./Chart";

type ChartSwitcherProps = {
  charts: ChartFragmentType[];
  selectLabel: string;
};

const getChartLabel = (chart: ChartFragmentType, index: number) =>
  chart.title || chart.selectChart?.title || `${index + 1}`;

const ChartSwitcher = ({ charts, selectLabel }: ChartSwitcherProps) => {
  const selectId = useId();
  const [selectedId, setSelectedId] = useState(charts[0]?.id);

  if (charts.length === 0) return null;

  const selected = charts.find((c) => c.id === selectedId) ?? charts[0];
  const hasSelect = charts.length > 1;

  return (
    <div>
      {hasSelect && (
        // mt-5: the Bootstrap Italia label is absolutely positioned above the select
        <div className="select-wrapper mt-5 mb-4 col-lg-6 col-12 px-0">
          <label htmlFor={selectId}>{selectLabel}</label>
          <select
            id={selectId}
            value={selected.id}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {charts.map((chart, index) => (
              <option key={chart.id} value={chart.id}>
                {getChartLabel(chart, index)}
              </option>
            ))}
          </select>
        </div>
      )}
      {/* key forces a full remount so the chart library re-initialises.
          With the select, title and subtitle are hidden: the select already
          shows the selected chart. */}
      <Chart key={selected.id} data={selected} showHeading={!hasSelect} />
    </div>
  );
};

export default ChartSwitcher;
