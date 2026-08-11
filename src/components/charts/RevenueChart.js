"use client";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function RevenueChart() {
  const options = {
    chart: { toolbar: { show: false } },
    colors: ["#CF7500"],
    xaxis: {
      categories: ["فروردین", "اردیبهشت", "خرداد", "تیر"],
    },
    tooltip: { theme: "light" },
  };

  const series = [
    {
      name: "درآمد (تومان)",
      data: [2300000, 3200000, 4100000, 3800000],
    },
  ];

  return <Chart options={options} series={series} type="bar" height={260} />;
}
