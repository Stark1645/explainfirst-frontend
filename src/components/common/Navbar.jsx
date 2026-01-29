import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import PsychologyIcon from "@mui/icons-material/Psychology";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

function Navbar({ role }) {
  const navigate = useNavigate();
  const { toggle } = useContext(ThemeContext);

  return (
    <AppBar position="sticky" elevation={0}>

      <Toolbar>
        <PsychologyIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          ExplainFirst
        </Typography>

        <IconButton color="inherit" onClick={toggle}>
          <DarkModeIcon />
        </IconButton>

        <Button color="inherit" onClick={() => navigate(`/${role}`)}>
          {role}
        </Button>

        <Button color="inherit" onClick={() => navigate("/")}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
