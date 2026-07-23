import { Card, type CardProps } from "@mui/material";

const GlassCard = ({
  children,
  ...props
}: CardProps) => {
  return (
    <Card
      {...props}
      sx={{
        borderRadius: "20px",
        overflow: "hidden",
        ...props.sx,
      }}
    >
      {children}
    </Card>
  );
};

export default GlassCard;