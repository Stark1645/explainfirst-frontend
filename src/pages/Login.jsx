import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import PsychologyIcon from "@mui/icons-material/Psychology";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <Card
        sx={{
          width: 420,
          backdropFilter: "blur(10px)",
          borderRadius: 4,
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)"
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={2} alignItems="center">
            <PsychologyIcon sx={{ fontSize: 50, color: "primary.main" }} />

            <Typography variant="h4" fontWeight="bold">
              ExplainFirst
            </Typography>

            <Typography
              variant="body1"
              align="center"
              color="text.secondary"
            >
              Understanding doesn’t start with answers.  
              It starts when you can <strong>explain</strong>.
            </Typography>

            <Button
              fullWidth
              size="large"
              variant="contained"
              startIcon={<SchoolIcon />}
              onClick={() => navigate("/student")}
              sx={{ mt: 2, py: 1.2 }}
            >
              Enter as Student
            </Button>

            <Button
              fullWidth
              size="large"
              variant="outlined"
              onClick={() => navigate("/faculty")}
              sx={{ py: 1.2 }}
            >
              Enter as Faculty
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
