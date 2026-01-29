import { useState } from "react";
import { Button, TextField, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";

function ChallengeQuestions({ onEvaluate }) {
  const [answers, setAnswers] = useState({
    why: "",
    assumption: "",
    failure: ""
  });

  const handleChange = (e) => {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  };

  const submit = () => {
    const filled = Object.values(answers).filter(
      (v) => v.trim() !== ""
    ).length;
    const score = 100 - filled * 25;
    onEvaluate(score);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        System Challenge
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        The system will now challenge your understanding. Answer carefully.
      </Typography>

      <Stack spacing={3}>
        <TextField
          fullWidth
          multiline
          rows={2}
          variant="filled"
          label="Why does this concept work?"
          name="why"
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          helperText="Explain the core principle"
          sx={{
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: 1
          }}
        />

        <TextField
          fullWidth
          multiline
          rows={2}
          variant="filled"
          label="What assumptions does it rely on?"
          name="assumption"
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          helperText="Mention required conditions or constraints"
          sx={{
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: 1
          }}
        />

        <TextField
          fullWidth
          multiline
          rows={2}
          variant="filled"
          label="When does this concept fail?"
          name="failure"
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          helperText="Describe edge cases or limitations"
          sx={{
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: 1
          }}
        />

        <Button
          variant="contained"
          color="secondary"
          size="large"
          sx={{
            alignSelf: "flex-end",
            mt: 1,
            boxShadow: "0 8px 20px rgba(147,51,234,0.4)"
          }}
          onClick={submit}
        >
          Evaluate Understanding
        </Button>
      </Stack>
    </motion.div>
  );
}

export default ChallengeQuestions;
