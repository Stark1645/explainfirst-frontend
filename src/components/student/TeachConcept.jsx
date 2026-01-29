import { useState } from "react";
import { Button, TextField, MenuItem, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";

function TeachConcept({ onNext }) {
  const [concept, setConcept] = useState("");
  const [explanation, setExplanation] = useState("");

  const submit = () => {
    if (!concept || !explanation) {
      alert("All fields required");
      return;
    }
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Teach a Concept
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Choose a concept and explain it as if you are teaching someone else.
      </Typography>

      <Stack spacing={3}>
        <TextField
          select
          fullWidth
          variant="filled"
          label="Concept"
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          InputLabelProps={{ shrink: true }}
          helperText="Select the concept you want to teach"
          sx={{
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: 1
          }}
        >
          <MenuItem value="Binary Search">Binary Search</MenuItem>
          <MenuItem value="Stack">Stack</MenuItem>
          <MenuItem value="Queue">Queue</MenuItem>
        </TextField>

        <TextField
          fullWidth
          multiline
          rows={4}
          variant="filled"
          label="Your Explanation"
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          InputLabelProps={{ shrink: true }}
          helperText="Explain as if the listener has never seen this concept before"
          sx={{
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: 1
          }}
        />

        <Button
          variant="contained"
          size="large"
          sx={{
            alignSelf: "flex-end",
            mt: 1,
            background: "linear-gradient(135deg, #2563eb, #9333ea)",
            boxShadow: "0 8px 20px rgba(37,99,235,0.4)"
          }}
          onClick={submit}
        >
          Continue
        </Button>
      </Stack>
    </motion.div>
  );
}

export default TeachConcept;
