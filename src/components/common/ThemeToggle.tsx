import {
  IconButton,
  Tooltip,
} from "@mui/material";

import {
  DarkMode,
  LightMode,
} from "@mui/icons-material";

interface Props {
  darkMode: boolean;
  onToggle: () => void;
}

const ThemeToggle = ({
  darkMode,
  onToggle,
}: Props) => {
  return (
    <Tooltip
      title={
        darkMode
          ? "Switch to Light Mode"
          : "Switch to Dark Mode"
      }
    >
      <IconButton
        onClick={onToggle}
        color="inherit"
      >
        {darkMode ? (
          <LightMode />
        ) : (
          <DarkMode />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;