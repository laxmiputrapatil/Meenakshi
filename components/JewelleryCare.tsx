import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Paper,
  Alert,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  ShieldCheck,
  Sparkles,
  Droplets,
  Sun,
  Gem,
  Wind,
  Shield,
  Home,
  Brush
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const JewelryCareGuide: React.FC = () => {
  return (
    <Box sx={{ bgcolor: 'white' }}>

      {/* ================= HERO ================= */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center'
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{
              letterSpacing: 3,
              color: 'secondary.main',
              fontWeight: 700,
              mb: 2,
              display: 'block'
            }}
          >
            JEWELRY CARE GUIDE
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Care for Your Meenakshi Jewels
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 300,
              opacity: 0.9,
              lineHeight: 1.8,
              maxWidth: 800,
              mx: 'auto'
            }}
          >
            Simple expert tips to preserve the beauty, purity, and brilliance of
            your precious jewelry for generations
          </Typography>
        </Container>
      </Box>

      {/* ================= QUICK TIP ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Alert severity="info" sx={{ mb: 6 }}>
          <Typography variant="h6" gutterBottom>Golden Rule</Typography>
          <Typography variant="body2">
            Jewelry should be the last thing you put on and the first thing you take off.
          </Typography>
        </Alert>

        <Paper sx={{ p: { xs: 4, md: 6 }, mb: 6 }}>
          <Typography
            variant="body1"
            paragraph
            sx={{ lineHeight: 1.8, color: 'text.secondary', mb: 4 }}
          >
            Every piece from <strong>Meenakshi Jewels</strong> is crafted with precision
            and tradition. With proper care, your jewelry will retain its shine,
            strength, and emotional value for years to come.
          </Typography>

          {/* ================= DAILY CARE ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Sparkles size={28} />
              1. Daily Wear & Care
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Sun size={24} />
                    <Typography variant="h6">Avoid</Typography>
                  </Box>
                  <Stack spacing={1}>
                    <Typography variant="body2">✗ Perfume, deodorants & cosmetics</Typography>
                    <Typography variant="body2">✗ Swimming, gyms & heavy chores</Typography>
                    <Typography variant="body2">✗ Direct heat and sunlight</Typography>
                    <Typography variant="body2">✗ Contact with chemicals</Typography>
                  </Stack>
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Shield size={24} />
                    <Typography variant="h6">Best Practices</Typography>
                  </Box>
                  <Stack spacing={1}>
                    <Typography variant="body2">✓ Wear after makeup & perfume</Typography>
                    <Typography variant="body2">✓ Remove before sleeping or bathing</Typography>
                    <Typography variant="body2">✓ Wipe with a soft cloth after use</Typography>
                    <Typography variant="body2">✓ Store separately</Typography>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* ================= CLEANING ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Brush size={28} />
              2. Cleaning by Jewelry Type
            </Typography>

            <Grid container spacing={3}>
              {[
                { material: 'Gold Jewelry', cleaning: 'Mild soap & warm water', freq: 'Monthly', warn: 'Avoid chemicals' },
                { material: 'Diamond Jewelry', cleaning: 'Professional cleaning', freq: '6 months', warn: 'Check prongs' },
                { material: 'Gemstone Jewelry', cleaning: 'Soft cloth only', freq: 'As needed', warn: 'Gem-specific care' },
                { material: 'Silver Jewelry', cleaning: 'Silver polish cloth', freq: 'After use', warn: 'Prevent tarnish' },
                { material: 'Platinum Jewelry', cleaning: 'Professional polish', freq: 'Yearly', warn: 'No abrasives' },
                { material: 'Pearls', cleaning: 'Damp cloth only', freq: 'Every wear', warn: 'Never soak' }
              ].map((item, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Paper sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6">{item.material}</Typography>
                    <Typography variant="body2"><strong>Cleaning:</strong> {item.cleaning}</Typography>
                    <Typography variant="body2"><strong>Frequency:</strong> {item.freq}</Typography>
                    <Alert severity="warning" sx={{ mt: 2, py: 0 }}>
                      {item.warn}
                    </Alert>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* ================= STORAGE ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Home size={28} />
              3. Proper Storage
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <List dense>
                  <ListItem><ListItemText primary="Store each piece separately" /></ListItem>
                  <ListItem><ListItemText primary="Use soft pouches or boxes" /></ListItem>
                  <ListItem><ListItemText primary="Avoid humid places (bathrooms)" /></ListItem>
                  <ListItem><ListItemText primary="Use anti-tarnish strips for silver" /></ListItem>
                </List>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, bgcolor: 'primary.light' }}>
                  <Typography variant="h6">Storage Don’ts</Typography>
                  <Typography variant="body2">✗ No plastic covers</Typography>
                  <Typography variant="body2">✗ No piling together</Typography>
                  <Typography variant="body2">✗ Avoid sunlight</Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* ================= MAINTENANCE ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              4. Professional Maintenance
            </Typography>

            <Grid container spacing={2}>
              {[
                'Professional cleaning every 6 months',
                'Annual prong & clasp inspection',
                'Polishing for scratches',
                'Rhodium plating for white gold',
                'Resizing if required'
              ].map((item, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="body2">{item}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* ================= SEASONAL CARE ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              5. Seasonal Care (Indian Climate)
            </Typography>

            <Grid container spacing={3}>
              {[
                { season: 'Summer', tips: ['Avoid sweat contact', 'Remove before swimming'] },
                { season: 'Monsoon', tips: ['Dry immediately', 'Store with silica gel'] },
                { season: 'Winter', tips: ['Moisturize before wearing', 'Avoid wool snagging'] },
                { season: 'Festive Wear', tips: ['Inspect clasps', 'Clean before storing'] }
              ].map((item, idx) => (
                <Grid item xs={12} sm={6} md={3} key={idx}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="h6">{item.season}</Typography>
                    {item.tips.map((tip, i) => (
                      <Typography key={i} variant="body2">• {tip}</Typography>
                    ))}
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* ================= LIFETIME SERVICE ================= */}
          <Box sx={{ p: 4, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <ShieldCheck size={28} />
              Meenakshi Jewels Care Promise
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph>
              We offer professional guidance and service support to help maintain your jewelry’s
              beauty and longevity.
            </Typography>

            <Button
              component={RouterLink}
              to="/contact"
              variant="contained"
            >
              Speak to a Jewelry Expert
            </Button>
          </Box>
        </Paper>

        {/* ================= CTA ================= */}
        <Paper sx={{ p: 4, bgcolor: 'primary.light', textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Need Personal Advice?
          </Typography>
          <Typography variant="body1" sx={{ mb: 4 }}>
            Our experts are happy to help you care for your jewelry.
          </Typography>
          <Button
            component={RouterLink}
            to="/contact"
            variant="contained"
            size="large"
          >
            Contact Meenakshi Jewels
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default JewelryCareGuide;
