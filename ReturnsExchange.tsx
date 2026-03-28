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
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  RefreshCw,
  ShieldCheck,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const ReturnsExchange: React.FC = () => {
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
            RETURNS & EXCHANGE
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Returns & Exchanges at Meenakshi Jewels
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
            Your satisfaction matters. We offer a transparent and customer-friendly
            return & exchange process for your peace of mind.
          </Typography>
        </Container>
      </Box>

      {/* ================= LAST UPDATED ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Paper sx={{ p: 3, bgcolor: 'primary.light', color: 'primary.main' }}>
          <Typography variant="body1" sx={{ fontWeight: 600, textAlign: 'center' }}>
            Last Updated: June 2024
          </Typography>
        </Paper>
      </Container>

      {/* ================= MAIN CONTENT ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Paper sx={{ p: { xs: 4, md: 6 }, mb: 6 }}>

          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary', mb: 4 }}>
            At <strong>Meenakshi Jewels</strong>, every piece of jewelry is crafted with care and tradition.
            If for any reason you are not fully satisfied with your purchase, we provide a clear and fair
            returns and exchange policy.
          </Typography>

          {/* ================= POLICY SUMMARY ================= */}
          <Grid container spacing={4} sx={{ mb: 6 }}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <Clock size={40} color="#2196F3" style={{ marginBottom: 16 }} />
                <Typography variant="h6">15-Day Return Window</Typography>
                <Typography variant="body2" color="text.secondary">
                  Eligible items can be returned or exchanged within 15 days of delivery
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <ShieldCheck size={40} color="#4CAF50" style={{ marginBottom: 16 }} />
                <Typography variant="h6">Secure & Verified</Typography>
                <Typography variant="body2" color="text.secondary">
                  All returns undergo quality and purity inspection
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <RefreshCw size={40} color="#FF9800" style={{ marginBottom: 16 }} />
                <Typography variant="h6">Easy Exchange</Typography>
                <Typography variant="body2" color="text.secondary">
                  Ring size and style exchanges available
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* ================= ELIGIBILITY ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <CheckCircle size={28} />
              1. Eligibility for Returns & Exchanges
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, bgcolor: '#E8F5E9' }}>
                  <Typography variant="h6" sx={{ color: '#2E7D32', display: 'flex', gap: 1 }}>
                    <CheckCircle size={20} />
                    Eligible Items
                  </Typography>
                  <List dense>
                    <ListItem><ListItemText primary="Unworn jewelry in original condition" /></ListItem>
                    <ListItem><ListItemText primary="Original packaging, tags & certificates intact" /></ListItem>
                    <ListItem><ListItemText primary="Returned within 15 days of delivery" /></ListItem>
                    <ListItem><ListItemText primary="Ring size exchanges (once per order)" /></ListItem>
                  </List>
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, bgcolor: '#FFEBEE' }}>
                  <Typography variant="h6" sx={{ color: '#C62828', display: 'flex', gap: 1 }}>
                    <XCircle size={20} />
                    Non-Eligible Items
                  </Typography>
                  <List dense>
                    <ListItem><ListItemText primary="Custom-made or personalized jewelry" /></ListItem>
                    <ListItem><ListItemText primary="Engraved items" /></ListItem>
                    <ListItem><ListItemText primary="Worn, damaged, or altered jewelry" /></ListItem>
                    <ListItem><ListItemText primary="Discounted / clearance items" /></ListItem>
                  </List>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* ================= HOW TO RETURN ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Package size={28} />
              2. How to Return or Exchange
            </Typography>

            <Grid container spacing={2}>
              {[
                'Submit a return request using your order ID',
                'Receive return instructions from our support team',
                'Pack the jewelry securely with original packaging',
                'Courier pickup or drop-off as advised',
                'Quality inspection upon receipt',
                'Refund or exchange processed after approval'
              ].map((step, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                    <Typography variant="h6">Step {idx + 1}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {step}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* ================= REFUNDS ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <DollarSign size={28} />
              3. Refund Information
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Refund Mode"
                  secondary="Original payment method or store credit (on request)"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Processing Time"
                  secondary="5–10 business days after quality approval"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Shipping Charges"
                  secondary="Original shipping charges are non-refundable"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= INTERNATIONAL ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              4. International Orders
            </Typography>

            <Alert severity="info">
              International return shipping and customs duties are borne by the customer.
            </Alert>
          </Box>

          {/* ================= IMPORTANT NOTES ================= */}
          <Box sx={{ p: 4, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              Important Notes
            </Typography>

            <List>
              <ListItem>
                <ListItemText primary="All returned items undergo inspection before approval" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Incomplete or damaged returns may be rejected" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Gift returns are issued as store credit" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Holiday-period orders may have extended return timelines" />
              </ListItem>
            </List>
          </Box>
        </Paper>

        {/* ================= CTA ================= */}
        <Paper sx={{ p: 4, bgcolor: 'primary.light', textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Need Help With a Return?
          </Typography>

          <Typography variant="body1" sx={{ mb: 4 }}>
            Our customer support team is happy to assist you.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
            <Button
              component={RouterLink}
              to="/contact"
              variant="contained"
              size="large"
            >
              Contact Support
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default ReturnsExchange;
