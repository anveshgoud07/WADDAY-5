export type EmployeeStatus =
  | "Active"
  | "On Leave"
  | "Away"
  | "Inactive";

export interface Employee {
  id: string;
  name: string;
  department: string;
  role: string;
  location: string;
  status: EmployeeStatus;
  experience: string;
}