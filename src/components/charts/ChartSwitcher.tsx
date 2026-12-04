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

  return (
    <div>
      {charts.length > 1 && (
        <div className="select-wrapper mb-4 col-lg-6 col-12 px-0">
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
      {/* key forces a full remount so the chart library re-initialises */}
      <Chart key={selected.id} data={selected} />
    </div>
  );
};

export default ChartSwitcher;
