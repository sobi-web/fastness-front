"use client";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function ProgressChart() {
  const options = {
    chart: { toolbar: { show: false } },
    stroke: { curve: "smooth", width: 4 },
    colors: ["#008060"],
    xaxis: { categories: ["هفته 1", "هفته 2", "هفته 3", "هفته 4"] },
    tooltip: { theme: "light" },
  };

  const series = [
    {
      name: "پیشرفت",
      data: [20, 35, 50, 70],
    },
  ];

  return <Chart options={options} series={series} type="line" height={260} />;
}
