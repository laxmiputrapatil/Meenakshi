import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  Grid,
  TextField,
  Button,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const GemstoneRecommendation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    weight: "",
    dob: "",
    birthHour: "01",
    birthMinute: "00",
    ampm: "AM",
    birthPlace: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const [result, setResult] = useState<any>(null);

  const calculateLifePath = (dob: string) => {
  if (!dob) return null;

  const digits = dob.replaceAll("-", "").split("").map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);

  while (sum > 9) {
    sum = sum
      .toString()
      .split("")
      .map(Number)
      .reduce((a, b) => a + b, 0);
  }

  return sum;
};

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const lifePath = calculateLifePath(formData.dob);

  if (!lifePath) return;

  const gemstoneName = gemstoneByNumber[lifePath];

  const gem = gemstones.find((g) => g.name === gemstoneName);

  setResult({
    lifePath,
    gem,
  });
};

  const gemstones = [
    { name: "Yellow Sapphire (Pukhraj)", finger: "Index Finger (Tarjani)" },
    { name: "Cat’s Eye (Lehsuniya)", finger: "Middle Finger (Madhyama)" },
    { name: "Blue Sapphire (Neelam)", finger: "Middle Finger (Madhyama)" },
    { name: "Opal", finger: "Middle Finger (Madhyama)" },
    { name: "Hessonite (Gomed)", finger: "Middle Finger (Madhyama)" },
    { name: "Ruby (Manik)", finger: "Ring Finger (Anamika)" },
    { name: "Red Coral (Moonga)", finger: "Ring Finger (Anamika)" },
    { name: "Emerald (Panna)", finger: "Little Finger (Kanishtha)" },
    { name: "Pearl (Moti)", finger: "Little Finger (Kanishtha)" },
  ];

  const gemstoneByNumber: any = {
  1: "Ruby (Manik)",
  2: "Pearl (Moti)",
  3: "Yellow Sapphire (Pukhraj)",
  4: "Hessonite (Gomed)",
  5: "Emerald (Panna)",
  6: "Opal",
  7: "Cat’s Eye (Lehsuniya)",
  8: "Blue Sapphire (Neelam)",
  9: "Red Coral (Moonga)",
};

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f2f2f2", py: { xs: 4, md: 8 } }}>
      <Container maxWidth="xl">
        {/* ================= PAGE HEADING ================= */}
<Box textAlign="center" mb={6}>
  <Typography
    variant="h3"
    sx={{ fontWeight: 700, color: "#2c2c2c", mb: 2 }}
  >
    Find Your Perfect Gemstone
  </Typography>

  <Typography
    variant="body1"
    sx={{
      maxWidth: 750,
      mx: "auto",
      color: "text.secondary",
      lineHeight: 1.8,
    }}
  >
    Discover the most suitable gemstone based on your date of birth and kundali details.
    Gemstones are known to balance planetary energies, enhance positivity,
    and attract prosperity, health, and success into your life. Fill in your
    birth details below to receive personalized gemstone guidance aligned
    with Vedic astrology principles.
  </Typography>
</Box>
        <Grid container spacing={4}>
          
          {/* ================= LEFT SIDE FORM ================= */}
          <Grid item xs={12} md={8}>
            <Card
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                variant="h4"
                sx={{ fontWeight: 600, mb: 4 }}
              >
                Gemstone Recommendation by Date of Birth & Kundali
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Enter your name"
                      name="name"
                      onChange={handleChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Enter your email"
                      name="email"
                      type="email"
                      onChange={handleChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Enter your phone number"
                      name="phone"
                      onChange={handleChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Enter your gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Body weight (in kg)"
                      name="weight"
                      onChange={handleChange}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      type="date"
                      label="Enter your birth date"
                      name="dob"
                      InputLabelProps={{ shrink: true }}
                      onChange={handleChange}
                    />
                  </Grid>

                  {/* Birth Time */}
                  <Grid item xs={4}>
                    <TextField
                      select
                      fullWidth
                      label="Hour"
                      name="birthHour"
                      value={formData.birthHour}
                      onChange={handleChange}
                    >
                      {[...Array(12)].map((_, i) => (
                        <MenuItem key={i + 1} value={i + 1}>
                          {i + 1}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={4}>
                    <TextField
                      select
                      fullWidth
                      label="Min"
                      name="birthMinute"
                      value={formData.birthMinute}
                      onChange={handleChange}
                    >
                      {[...Array(60)].map((_, i) => (
                        <MenuItem key={i} value={i}>
                          {i < 10 ? `0${i}` : i}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={4}>
                    <TextField
                      select
                      fullWidth
                      label="AM/PM"
                      name="ampm"
                      value={formData.ampm}
                      onChange={handleChange}
                    >
                      <MenuItem value="AM">AM</MenuItem>
                      <MenuItem value="PM">PM</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Enter your birth place"
                      name="birthPlace"
                      onChange={handleChange}
                    />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  fullWidth
                  sx={{
                    mt: 4,
                    py: 1.5,
                    bgcolor: "#103178",
                    color: "#fff",
                    fontWeight: 600,
                    "&:hover": {
                      bgcolor: "#6d3410",
                    },
                  }}
                >
                  Submit
                </Button>
              </form>
              {result && (
  <Box sx={{ mt: 5 }}>
    <Typography
      variant="h5"
      sx={{ fontWeight: 700, mb: 2, color: "#103178" }}
    >
      Your Gemstone Recommendation
    </Typography>

    <Card
      sx={{
        p: 3,
        borderRadius: 3,
        border: "2px solid",
        borderColor: "#103178",
      }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>
        Life Path Number: {result.lifePath}
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        {result.gem?.name}
      </Typography>

      <Typography variant="body2" sx={{ mt: 1 }}>
        Finger to Wear: {result.gem?.finger}
      </Typography>

      <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>
        This gemstone is recommended according to your birth numerology
        to balance planetary energies and bring prosperity and positivity.
      </Typography>
    </Card>
  </Box>
)}
            </Card>
          </Grid>

          {/* ================= RIGHT SIDE TABLE ================= */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                variant="h6"
                align="center"
                sx={{ fontWeight: 600, mb: 2 }}
              >
                Suggested Finger to Wear Gemstones
              </Typography>

              <TableContainer component={Paper} elevation={0}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell><b>Gem Name</b></TableCell>
                      <TableCell><b>Finger to Wear</b></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {gemstones.map((gem, index) => (
                      <TableRow key={index}>
                        <TableCell>{gem.name}</TableCell>
                        <TableCell>{gem.finger}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default GemstoneRecommendation;