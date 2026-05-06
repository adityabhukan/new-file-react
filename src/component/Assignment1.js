import { useState } from "react";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { TextField, Box, MenuItem, Button, Typography, } from "@mui/material";

function Assignment1() {
  const steps = ["First Step", "Second Step", "Confirmation"];

  const [activeStep, setActiveStep] = useState(0);
  const [gender, setGender] = useState("");
  const [genderError, setGenderError] = useState(false);

  const handleNext = () => {
    if (!gender) {
      setGenderError(true);
      return;
    }
    setActiveStep((prev) => prev + 1);
  };

  return (
    <>
      
      <style>{`
        body {
          background-color: #f4f6f8;
          font-family: Roboto, Arial, sans-serif;
        }`}</style>

      <Box
        sx={{
          maxWidth: 720,
          margin: "60px auto",
          backgroundColor: "#fff",
          padding: "40px 50px",
          borderRadius: 2,
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        }}>
        
        <Typography
          variant="h4"
          align="center"
          fontWeight={600}
          gutterBottom>
          Multi Step Form
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          sx={{ mb: 4 }}>
          React Material UI multi step form with basic form validation topic.
        </Typography>

        
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        
        <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
          <TextField
            label="First Name *"
            variant="standard"
            fullWidth/>
          <TextField
            label="Last Name *"
            variant="standard"
            fullWidth/>
        </Box>

        <Box sx={{ mb: 3 }}>
          <TextField
            label="Email"
            variant="standard"
            fullWidth/>
        </Box>

        
        <Box sx={{ mb: 4 }}>
          <TextField
            label="Gender"
            select
            fullWidth
            value={gender}
            onChange={(e) => {
              setGender(e.target.value);
              setGenderError(false);
            }}
            error={genderError}
            helperText={genderError ? "Gender is required" : ""}>
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </TextField>
        </Box>

        
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              px: 4,
              textTransform: "none",
              fontWeight: 500,
            }}>
            NEXT
          </Button>
        </Box>
      </Box>
    </>
  );
}

export default Assignment1;
