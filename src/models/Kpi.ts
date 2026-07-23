import type{ ReactNode } from "react";

export type KpiTrend = "up" | "down";

export interface KpiModel {
  id: string;
  title: string;
  value: string;
  percentage: string;
  trend: KpiTrend;
  icon: ReactNode;
  gradient: string;
}