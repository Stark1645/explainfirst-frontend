import { useState } from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Typography
} from "@mui/material";
import { motion } from "framer-motion";

import Navbar from "../components/common/Navbar";
import TeachConcept from "../components/student/TeachConcept";
import ChallengeQuestions from "../components/student/ChallengeQuestions";
import Result from "../components/student/Result";

const steps = ["Teach Concept", "Challenge Questions", "Result"];

function StudentDashboard() {
  const [activeStep, setActiveStep] = useState(0);
  const [score, setScore] = useState(0);

  return (
    <>
      <Navbar role="student" />

      <Box
  sx={(theme) => ({
    px: 4,
    pb: 6,
    minHeight: "100vh",
    background:
      theme.palette.mode === "dark"
        ? "radial-gradient(circle at top, #1e293b 0%, #020617 60%)"
        : "linear-gradient(#f8fafc, #eef2ff)"
  })}
>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Teach to Prove Understanding
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Explain a concept, defend it, and see whether you truly understand it.
        </Typography>

        <Stepper
          activeStep={activeStep}
          sx={{
            mb: 4,
            "& .MuiStepLabel-label": {
              color: "rgba(255,255,255,0.7)"
            }
          }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <motion.div
          key={activeStep}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card
  elevation={0}
  sx={(theme) => ({
    borderRadius: 3,
    border:
      theme.palette.mode === "dark"
        ? "1px solid rgba(255,255,255,0.08)"
        : "1px solid rgba(0,0,0,0.08)",
    background:
      theme.palette.mode === "dark"
        ? "rgba(30, 41, 59, 0.9)"
        : "#ffffff",
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 20px 40px rgba(0,0,0,0.6)"
        : "0 10px 30px rgba(0,0,0,0.12)"
  })}
>

            <CardContent sx={{ p: 4 }}>
              {activeStep === 0 && (
                <TeachConcept onNext={() => setActiveStep(1)} />
              )}

              {activeStep === 1 && (
                <ChallengeQuestions
                  onEvaluate={(val) => {
                    setScore(val);
                    setActiveStep(2);
                  }}
                />
              )}

              {activeStep === 2 && <Result score={score} />}
            </CardContent>
          </Card>
        </motion.div>
      </Box>
    </>
  );
}

export default StudentDashboard;
