import { useState } from "react";
import { Box, Stepper, Step, StepLabel, TextField, Button, Typography } from "@mui/material";

const steps = ["1", "2", "3", "4"];

function Assignment2() {
  const [activeStep] = useState(1);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(false);

  const handleNext = () => {
    if (!password || password !== confirmPassword) {
      setError(true);
      return;
    }
    setError(false);
    alert("Next Step");
  };

  return (
    <>
      <style>{`
        body {
          background-color: #f3f4f6;
          font-family: Roboto, Arial, sans-serif;
        }
      `}</style>

      <Box
        sx={{
          maxWidth: 600,
          margin: "60px auto",
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "12px",
          border: "2px solid #7c3aed",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
        }}>

        
        <Typography variant="h6" fontWeight={600} mb={3}>
          Multi Step Form
        </Typography>

        
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label, index) => (
            <Step key={index}>
              <StepLabel
                StepIconProps={{
                  sx: {
                    color:
                      index <= activeStep ? "#7c3aed" : "#e5e7eb",
                    "&.Mui-active": { color: "#7c3aed" },
                    "&.Mui-completed": { color: "#7c3aed" }
                  }
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        
        <TextField
          label="Password *"
          type="password"
          fullWidth
          sx={{ mb: 3 }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={error && !password}/>

    
        <TextField
          label="Confirm Password *"
          type="password"
          fullWidth
          sx={{ mb: 4 }}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={error && password !== confirmPassword}
          helperText={
            error && password !== confirmPassword
              ? "Passwords do not match"
              : ""
          }/>

        
        <Box sx={{ textAlign: "center" }}>
          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              backgroundColor: "#7c3aed",
              px: 5,
              py: 1,
              textTransform: "none",
              fontWeight: 500,
              "&:hover": {
                backgroundColor: "#6d28d9"
              }
            }}
          >
            Next
          </Button>
        </Box>
      </Box>
    </>
  );
}

export default Assignment2;
