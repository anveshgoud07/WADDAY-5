import type { Activity } from "../models/Activity";

export const activities: Activity[] = [
  {
    id: "1",
    title: "Employee Added",
    description: "Anvesh Goud joined Engineering",
    time: "5 minutes ago",
    type: "employee",
  },
  {
    id: "2",
    title: "Training Completed",
    description: "Mahesh completed React Advanced Training",
    time: "25 minutes ago",
    type: "training",
  },
  {
    id: "3",
    title: "Report Generated",
    description: "Workforce Analytics report generated",
    time: "1 hour ago",
    type: "report",
  },
  {
    id: "4",
    title: "Department Updated",
    description: "Finance department information updated",
    time: "2 hours ago",
    type: "department",
  },
];