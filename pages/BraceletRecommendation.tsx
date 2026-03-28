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
  Checkbox,
  FormControlLabel,
} from "@mui/material";

const BraceletRecommendation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suggestionBy: "Birth",
    dob: "",
    birthHour: "01",
    birthMinute: "00",
    ampm: "AM",
    birthPlace: "",
    unknownTime: false,
  });
  const [result, setResult] = useState<any>(null);

  const handleChange = (e: any) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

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

  if (!lifePath) {
    return;
  }

  const recommendedBraceletName = braceletByNumber[lifePath];

  const bracelet = bracelets.find(
    (b) => b.name === recommendedBraceletName
  );

  setResult({
    lifePath,
    bracelet,
  });
};

  const bracelets = [
    {name: "Bloodstone Bracelet", image:"https://astrotalk.store/cdn/shop/files/xs9bzurowvho20b1qbig.webp?v=1758470833&width=900"},
    { name: "Sunstone Bracelet", image: "https://gemsmantra.com/cdn/shop/files/SKU279_2_b13b272b-867b-4dcf-a75e-efaacd70c13f.jpg?v=1763020759&width=600"},
    { name: "Mother of Pearl Bracelet", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSgui5CpOcQrKiiR1rFRgW_J_TOmU9IBQ2QMqrAxqbIavN87D71xzk3VwJvYkgepIaD3p1i-zDDADGlklbhCvKeQd5xOneqoW1UGmd6xHAkOYUep8bRwnUH" },
     { name: "Dragon Vein Agate Bracelet", image: "https://gemsmantra.com/cdn/shop/files/SKU245_1_4c652188-f1aa-4440-bc9d-ec03f6e3ff04.jpg?v=1763020343&width=600"},
    { name: "Golden Obsidian Bracelet", image:"https://gemsmantra.com/cdn/shop/files/DSC03464.jpg?v=1759475608&width=600"},
    { name: "Green Aventurine Bracelet", image:"https://gemsmantra.com/cdn/shop/files/KAN00064.jpg?v=1763020217&width=600"},
    { name: "Rose Quartz Bracelet", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQYOgbuPFxK0A6Gy4BJmecgGcMqzZDk985fK403cDeIp0HObUKribkPam0Yz_R3303J3U5w3gUERC9ez48LpyvPJT0gclnUsZdYSAQ4jzk" },
    { name: "Amethyst Bracelet", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSGO_FN0jbAw07VYI7Z0mRNPS-lIHxdhSWiXBFV97DIXpZHB0G_OMNsXVjPzBs0U2sznilyKp397v0f6yooWF22HnpB4KjJ" },
{ name: "Pyrite Premium Bracelet", image: "https://gemsmantra.com/cdn/shop/files/1_8a3c5e5c-8774-43a6-8bdb-d844eaab269f.jpg?v=1763020700&width=600"}
  ];

  const braceletByNumber: any = {
  1: "Sunstone Bracelet",
  2: "Moonstone Bracelet",
  3: "Amethyst Bracelet",
  4: "Bloodstone Bracelet",
  5: "Green Aventurine Bracelet",
  6: "Rose Quartz Bracelet",
  7: "Amethyst Bracelet",
  8: "Pyrite Premium Bracelet",
  9: "Dragon Vein Agate Bracelet",
};

  return (
    <Box sx={{ minHeight: "100vh", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", mb: 6 }}>
  <Typography
    variant="h3"
    sx={{
      fontWeight: 800,
      mb: 2,
      color: "primary.main",
    }}
  >
    Discover Your Lucky Healing Bracelet
  </Typography>

  <Typography
    variant="body1"
    sx={{
      maxWidth: "750px",
      mx: "auto",
      color: "text.secondary",
      lineHeight: 1.8,
    }}
  >
    Our Lucky Bracelet Calculator analyzes your birth details or name to
    recommend the most suitable crystal bracelet for you. Each bracelet is
    carefully selected based on astrological principles and healing energies
    to enhance positivity, protection, prosperity, confidence, and emotional
    balance in your life. Fill in your details below to find the bracelet
    aligned with your destiny.
  </Typography>
</Box>
        <Grid container spacing={4}>

          {/* ================= LEFT SIDE FORM ================= */}
          <Grid item xs={12} md={8}>
            <Card
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, mb: 4, color: "primary.main" }}
              >
                Lucky Bracelet Calculator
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
                      label="Bracelet Suggestion By"
                      name="suggestionBy"
                      value={formData.suggestionBy}
                      onChange={handleChange}
                    >
                      <MenuItem value="Birth">Birth</MenuItem>
                      <MenuItem value="Name">Name</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      type="date"
                      label="Enter your birth date"
                      name="dob"
                      InputLabelProps={{ shrink: true }}
                      onChange={handleChange}
                    />
                  </Grid>

                  {!formData.unknownTime && (
                    <>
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
                    </>
                  )}

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="unknownTime"
                          checked={formData.unknownTime}
                          onChange={handleChange}
                        />
                      }
                      label="I don't know the birth time"
                    />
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
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 4,
                    py: 1.5,
                    bgcolor: "primary.main",
                    fontWeight: 700,
                    "&:hover": {
                      bgcolor: "primary.dark",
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
      sx={{ fontWeight: 700, mb: 2, color: "primary.main" }}
    >
      Your Result
    </Typography>

    <Card
      sx={{
        p: 3,
        textAlign: "center",
        borderRadius: 3,
        border: "2px solid",
        borderColor: "primary.main",
      }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>
        Life Path Number: {result.lifePath}
      </Typography>

      <Box
        component="img"
        src={result.bracelet?.image}
        sx={{
          width: 120,
          height: 120,
          objectFit: "contain",
          my: 2,
        }}
      />

      <Typography variant="h6" fontWeight={600}>
        {result.bracelet?.name}
      </Typography>

      <Typography variant="body2" sx={{ mt: 1 }}>
        This bracelet is recommended based on your birth numerology to
        enhance positivity, protection and success.
      </Typography>
    </Card>
  </Box>
)}
            </Card>
          </Grid>

          {/* ================= RIGHT SIDE BRACELET GRID ================= */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                variant="h5"
                align="center"
                sx={{ fontWeight: 700, mb: 3, color: "primary.main" }}
              >
                Bracelets
              </Typography>

              <Grid container spacing={2}>
                {bracelets.map((item, index) => (
                  <Grid item xs={4} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        textAlign: "center",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        transition: "0.3s",
                        cursor: "pointer",
                        "&:hover": {
                          boxShadow: 3,
                          borderColor: "primary.main",
                        },
                      }}
                    >
                      <Box
                        component="img"
                        src={item.image}
                        alt={item.name}
                        sx={{
                          width: "70px",
                          height: "70px",
                          objectFit: "contain",
                          mb: 1,
                        }}
                      />
                      <Typography variant="body2" fontWeight={500}>
                        {item.name}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

            </Card>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default BraceletRecommendation;