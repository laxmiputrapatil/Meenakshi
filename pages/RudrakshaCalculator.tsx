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
  FormControlLabel,
  Checkbox,
  Divider,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

const RudrakshaCalculator: React.FC = () => {
  const [formData, setFormData] = useState({
    suggestionType: "birth",
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    size: "", // New field for Grading Logic
    birthHour: "",
    birthMinute: "",
    ampm: "AM",
    placeOfBirth: "",
    unknownTime: false,
  });

  const [recommendation, setRecommendation] = useState<{
    mukhi: string;
    benefit: string;
  } | null>(null);

  const handleChange = (e: any) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.dob) {
      setRecommendation({
        mukhi: "",
        benefit: "Please enter your Date of Birth.",
      });
      return;
    }

    const birthDate = new Date(formData.dob);
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;

    // 1. ZODIAC LOGIC (Planetary Position)
    const getZodiac = (d: number, m: number) => {
      if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return "Aries";
      if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return "Taurus";
      if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return "Gemini";
      if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return "Cancer";
      if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return "Leo";
      if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return "Virgo";
      if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return "Libra";
      if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return "Scorpio";
      if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return "Sagittarius";
      if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return "Capricorn";
      if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return "Aquarius";
      return "Pisces";
    };

    const sign = getZodiac(day, month);

    // 2. MUKHI & BENEFIT MAP (Based on your Script)
    const planetaryMap: any = {
      Aries: { mukhi: "3 Mukhi", benefit: "Confidence & Energy (Agni Dev) - Aries/Mars" },
      Taurus: { mukhi: "6 Mukhi", benefit: "Attraction & Confidence (Kartikeya) - Taurus/Venus" },
      Gemini: { mukhi: "4 Mukhi", benefit: "Wisdom & Knowledge (Lord Brahma) - Gemini/Mercury" },
      Cancer: { mukhi: "2 Mukhi", benefit: "Harmony & Relationships (Ardhanareshwar) - Cancer/Moon" },
      Leo: { mukhi: "1 Mukhi", benefit: "Leadership & Meditation (Lord Shiva) - Leo/Sun" },
      Virgo: { mukhi: "4 Mukhi", benefit: "Wisdom & Knowledge (Lord Brahma) - Virgo/Mercury" },
      Libra: { mukhi: "6 Mukhi", benefit: "Attraction & Confidence (Kartikeya) - Libra/Venus" },
      Scorpio: { mukhi: "3 Mukhi", benefit: "Confidence & Energy (Agni Dev) - Scorpio/Mars" },
      Sagittarius: { mukhi: "5 Mukhi", benefit: "General Wellbeing & Health (Kalagni Rudra) - Sag/Jupiter" },
      Capricorn: { mukhi: "7 Mukhi", benefit: "Wealth & Prosperity (Mahalakshmi) - Cap/Saturn" },
      Aquarius: { mukhi: "7 Mukhi", benefit: "Wealth & Prosperity (Mahalakshmi) - Aqua/Saturn" },
      Pisces: { mukhi: "5 Mukhi", benefit: "General Wellbeing & Health (Kalagni Rudra) - Pisces/Jupiter" },
    };

    const rec = planetaryMap[sign];

    // 3. GRADING LOGIC (Size based)
    let gradeText = "";
    const sizeVal = parseFloat(formData.size);
    if (sizeVal > 0) {
      if (sizeVal < 20) gradeText = " (Regular Grade)";
      else if (sizeVal <= 23) gradeText = " (Medium Grade)";
      else if (sizeVal <= 26) gradeText = " (Collector Grade)";
      else gradeText = " (Super Collector / Rare Grade)";
    }

    setRecommendation({
      mukhi: `${rec.mukhi}${gradeText}`,
      benefit: `Sign: ${sign} | Benefit: ${rec.benefit}`,
    });
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8f9fa", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* ================= HEADER ================= */}
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}>
            Rudraksha Calculator
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 600, mx: "auto" }}>
            Discover your ideal Rudraksha based on your planetary positions and birth details.
          </Typography>
          <Box sx={{ width: 80, height: 4, bgcolor: "secondary.main", mx: "auto", mt: 2, borderRadius: 2 }} />
        </Box>

        {/* ================= MAIN CONTENT ================= */}
        <Grid container spacing={4} alignItems="stretch">
          {/* LEFT SIDE: IMAGE */}
          <Grid item xs={12} md={5} sx={{ order: { xs: 1, md: 0 } }}>
            <Box sx={{ width: '100%', height: { xs: 250, md: '100%' }, borderRadius: 4, overflow: 'hidden', boxShadow: "0 10px 40px rgba(16, 49, 120, 0.1)" }}>
              <Box component="img" src="https://gemsmantra.com/cdn/shop/files/Form_k_sath.jpg?v=1763540175&width=1000" alt="Sacred Rudraksha" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          </Grid>

          {/* RIGHT SIDE: CALCULATOR */}
          <Grid item xs={12} md={7}>
            <Card sx={{ borderRadius: 4, p: { xs: 3, md: 5 }, height: '100%', border: "1px solid", borderColor: "divider", boxShadow: "0 10px 40px rgba(16, 49, 120, 0.08)" }}>
              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField select fullWidth label="Rudraksha Suggestion By" name="suggestionType" value={formData.suggestionType} onChange={handleChange}>
                      <MenuItem value="birth">Birth Details</MenuItem>
                      <MenuItem value="name">Name Only</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField fullWidth label="Full Name" name="fullName" onChange={handleChange} required />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField fullWidth label="Email" name="email" type="email" onChange={handleChange} required />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField fullWidth type="date" label="Date of Birth" name="dob" InputLabelProps={{ shrink: true }} onChange={handleChange} required />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField fullWidth label="Bead Size (mm)" name="size" type="number" placeholder="e.g. 24" onChange={handleChange} helperText="Check quality grade" />
                  </Grid>
                  {!formData.unknownTime && (
                    <>
                      <Grid item xs={4}>
                        <TextField select fullWidth label="Hour" name="birthHour" value={formData.birthHour} onChange={handleChange}>
                          {[...Array(12)].map((_, i) => (<MenuItem key={i + 1} value={i + 1}>{i + 1}</MenuItem>))}
                        </TextField>
                      </Grid>
                      <Grid item xs={4}>
                        <TextField select fullWidth label="Min" name="birthMinute" value={formData.birthMinute} onChange={handleChange}>
                          {[...Array(60)].map((_, i) => (<MenuItem key={i} value={i}>{i}</MenuItem>))}
                        </TextField>
                      </Grid>
                      <Grid item xs={4}>
                        <TextField select fullWidth label="AM/PM" name="ampm" value={formData.ampm} onChange={handleChange}>
                          <MenuItem value="AM">AM</MenuItem>
                          <MenuItem value="PM">PM</MenuItem>
                        </TextField>
                      </Grid>
                    </>
                  )}
                  <Grid item xs={12}>
                    <FormControlLabel control={<Checkbox name="unknownTime" onChange={handleChange} />} label="I don't know my birth time" />
                  </Grid>
                </Grid>

                <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 4, bgcolor: "primary.main", fontWeight: 700, letterSpacing: 1, "&:hover": { bgcolor: "primary.dark" } }}>
                  Calculate My Rudraksha
                </Button>
              </form>
            </Card>
          </Grid>
        </Grid>

        {/* ================= RESULT ================= */}
        {recommendation && (
          <Paper sx={{ mt: 6, p: 4, borderRadius: 3, bgcolor: "primary.light", borderLeft: "5px solid", borderColor: "secondary.main" }}>
            <Typography variant="h6" color="primary.main" gutterBottom>
              Your Recommended Rudraksha
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {recommendation.mukhi}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {recommendation.benefit}
            </Typography>
          </Paper>
        )}

        {/* ================= INFO SECTIONS ================= */}
        <Box sx={{ mt: 10 }}>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700, mb: 2 }}>What is Rudraksha?</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Rudraksha beads are organic seeds from the <i>Elaeocarpus ganitrus</i> tree. In Sanskrit, <b>Rudraksha</b> means "Tears of Shiva."
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700, mb: 3 }}>Types</Typography>
              {[{ m: "1 Mukhi", d: "Pure Consciousness (Lord Shiva). For meditation." },
                { m: "2 Mukhi", d: "Unity (Ardhanarishwara). For balance." },
                { m: "3 Mukhi", d: "Agni (Fire). For confidence." },
                { m: "4 Mukhi", d: "Lord Brahma. For wisdom." },
                { m: "5 Mukhi", d: "General health and inner peace." }].map((item, index) => (
                <Accordion key={index} sx={{ boxShadow: 'none', borderBottom: '1px solid #ddd', '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<Typography color="secondary.main">▼</Typography>}>
                    <Typography sx={{ fontWeight: 700 }}>{item.m}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2">{item.d}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default RudrakshaCalculator;