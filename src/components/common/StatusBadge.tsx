import { Chip } from "@mui/material";
import type { EmployeeStatus } from "../../models/Employee";

interface Props {
  status: EmployeeStatus;
}

const StatusBadge = ({ status }: Props) => {
  const getColor = () => {
    switch (status) {
      case "Active":
        return "success";

      case "On Leave":
        return "warning";

      case "Away":
        return "info";

      case "Inactive":
        return "error";

      default:
        return "default";
    }
  };

  return (
    <Chip
      label={status}
      color={getColor()}
      size="small"
      variant="outlined"
    />
  );
};

export default StatusBadge;