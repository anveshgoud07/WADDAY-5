import {
  Grid,
} from "@mui/material";

import KpiCard from "./KpiCard";
import { kpiData } from "../../data/kpis";

const KpiGrid = () => {
  return (
    <Grid
      container
      spacing={2}
    >
      {kpiData.map((kpi) => (
        <Grid
        key={kpi.id}
          size={{
            xs: 12,
            sm: 6,
            lg: 4,
            xl: 2,
          }}
          
        >
          <KpiCard kpi={kpi} />
        </Grid>
      ))}
    </Grid>
  );
};

export default KpiGrid;