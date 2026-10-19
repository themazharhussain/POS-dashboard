import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import {
  NgApexchartsModule,
  ApexAxisChartSeries,
  ApexXAxis,
  ApexDataLabels,
  ApexStroke,
  ApexGrid,
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart,
  ApexLegend,
  ApexYAxis,
  ApexFill,
} from "ng-apexcharts";
import { ToastyService } from "../../../../core/services/toasty.service";

export interface DonutChartOptions {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  responsive: ApexResponsive[];
  legend: ApexLegend;
}

export type TrendChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  dataLabels: ApexDataLabels;
  grid: ApexGrid;
  stroke: ApexStroke;
  colors: string[];
  fill: ApexFill;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];

/** Shared look for the two small trend charts on the first row. */
function trendChart(name: string, data: number[], color: string): TrendChartOptions {
  return {
    series: [{ name, data }],
    chart: {
      height: 240,
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
      fontFamily: "Inter, sans-serif",
    },
    colors: [color],
    fill: { type: "gradient", gradient: { opacityFrom: 0.35, opacityTo: 0.02 } },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2.5 },
    grid: { borderColor: "#f0f0f0", strokeDashArray: 4 },
    xaxis: { categories: MONTHS, axisBorder: { show: false }, axisTicks: { show: false } },
    yaxis: { labels: { formatter: (v: number) => `$${Math.round(v)}k` } },
  };
}

@Component({
  selector: "app-home",
  imports: [CommonModule, NgApexchartsModule, TranslateModule, RouterLink],
  templateUrl: "./home.component.html",
})
export class HomeComponent {
  constructor(
    private toasty: ToastyService,
    private translate: TranslateService,
  ) {}

  public readonly salesChart = trendChart("Sales", [18, 22, 19, 27, 25, 31, 34, 38, 46], "#335C67");
  public readonly closingsChart = trendChart("Closings", [12, 15, 14, 19, 18, 22, 21, 26, 29], "#F79009");

  public readonly branchChart: DonutChartOptions = {
    series: [13, 43, 22],
    chart: { type: "donut", width: 260, fontFamily: "Inter, sans-serif" },
    labels: ["Branch 1", "Branch 2", "Branch 3"],
    colors: ["#F79009", "#335C67", "#06AED4"],
    legend: { position: "bottom" },
    responsive: [{ breakpoint: 480, options: { chart: { width: 240 } } }],
  };

  public readonly kpis = {
    dailySales: 13450,
    dailySalesChange: 4.2,
    promoSales: 3820,
    closings: 12980,
    closingsChange: 2.7,
    totalBalance: 35916.81,
    available: 28410.5,
  };

  public readonly topItems = [
    { code: "A001", desc: "Olive Oil", change: 3.4 },
    { code: "A002", desc: "Rice 10kg", change: 2.9 },
    { code: "A003", desc: "Sugar 5kg", change: 2.1 },
    { code: "A004", desc: "Wheat Flour", change: 1.6 },
    { code: "A005", desc: "Milk Pack", change: 0.8 },
  ];

  public readonly stockItems = [
    { name: "Tomato", qty: "2 kg", out: false },
    { name: "Potato", qty: "5 kg", out: false },
    { name: "Cooking Oil", qty: "1 L", out: false },
    { name: "Salt", qty: "Out of stock", out: true },
    { name: "Onion", qty: "3 kg", out: false },
  ];

  public readonly topSelling = [
    { name: "Cadbury Chocolate", time: "Today, 09:36 AM", units: 337, revenue: 4805 },
    { name: "Nestlé Water 1.5L", time: "Today, 09:12 AM", units: 291, revenue: 1164 },
    { name: "Lipton Yellow Label", time: "Today, 08:50 AM", units: 214, revenue: 2996 },
    { name: "Almarai Milk 2L", time: "Today, 08:31 AM", units: 188, revenue: 2068 },
  ];

  sendReminder() {
    this.toasty.success(
      this.translate.instant("DASHBOARD.REMINDER_SENT", { count: this.stockItems.length }),
    );
  }
}
