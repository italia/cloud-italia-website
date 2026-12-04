import type { ChartFragmentType } from "@graphql/fragment/commonFragments";
import {
  ChartWrapper,
  type FieldDataType,
  type InfosType,
} from "graph-italia-components";
import "graph-italia-components/dist/style.css";

type ChartProps = {
  data: ChartFragmentType;
  /** Show the chart title and subtitle (default true). */
  showHeading?: boolean;
};

const Chart = ({ data, showHeading = true }: ChartProps) => {
  const info: InfosType = {
    text: data.info ?? "",
    title: data.title ?? undefined,
    subTitle: data.subtitle ?? undefined,
    chartFooterText: data.footerText ?? undefined,
  };

  const extra = {
    id: data.id || "default-chart-id",
    enableDownloadData: data.downloadData,
    enableDownloadImage: data.downloadImage,
    ...(data.showShare
      ? {
          shareFunction: (id: string) =>
            console.log("Share function called", id),
        }
      : {}),
  };

  return (
    <div className="d-flex align-items-center justify-content-center">
      <ChartWrapper
        data={data.selectChart?.chartData as FieldDataType}
        info={info}
        showHeading={showHeading}
        // Bootstrap Italia sprite (the library defaults to /sprites.svg)
        spritePath="/bsi-svg/sprites.svg"
        {...extra}
      />
    </div>
  );
};

export default Chart;
