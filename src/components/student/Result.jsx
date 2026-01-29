import { Alert, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

function Result({ score }) {
  let verdict = "Teach-Ready";
  let severity = "success";
  let message = "You can confidently explain this concept.";

  if (score > 50) {
    verdict = "Memorized Only";
    severity = "error";
    message = "You know the surface, but cannot defend the concept.";
  } else if (score > 25) {
    verdict = "Partially Understood";
    severity = "warning";
    message = "You understand parts of the concept, but gaps remain.";
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Box>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Teachability Result
        </Typography>

        <Alert severity={severity} sx={{ mb: 2 }}>
          <strong>{verdict}</strong>
        </Alert>

        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>

        <Typography variant="caption" display="block" sx={{ mt: 1 }}>
          Confidence Gap Score: {score}
        </Typography>
      </Box>
    </motion.div>
  );
}

export default Result;
