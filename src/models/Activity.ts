export type ActivityType =
  | "employee"
  | "training"
  | "report"
  | "department";

export interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
  type: ActivityType;
}