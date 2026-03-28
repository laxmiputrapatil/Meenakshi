import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Grid,
  Avatar
} from '@mui/material';
import {
  Truck,
  ShieldCheck,
  Clock,
  MapPin,
  Package,
  Globe
} from 'lucide-react';

const ShippingPolicy: React.FC = () => {
  return (
    <Box sx={{ bgcolor: 'white' }}>

      {/* ================= HERO SECTION ================= */}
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
            SHIPPING POLICY
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Shipping & Delivery Information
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
            Secure, insured, and carefully handled delivery for your precious
            Meenakshi Jewels purchases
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

          <Typography
            variant="body1"
            paragraph
            sx={{ lineHeight: 1.8, color: 'text.secondary', mb: 4 }}
          >
            At <strong>Meenakshi Jewels</strong>, we understand that every jewelry
            purchase is valuable and meaningful. We ensure that each order is
            packed, insured, and shipped with the highest standards of care,
            security, and reliability.
          </Typography>

          {/* ================= DOMESTIC SHIPPING ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h4"
              sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}
            >
              <MapPin size={28} />
              1. Domestic Shipping (Within India)
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Truck size={24} />
                    <Typography variant="h6">Standard Shipping</Typography>
                  </Box>
                  <List dense>
                    <ListItem>
                      <ListItemText
                        primary="Free shipping across India"
                        secondary="No minimum order value"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Delivery Timeline"
                        secondary="5–7 business days"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Tracking"
                        secondary="Tracking details shared via SMS and email"
                      />
                    </ListItem>
                  </List>
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Clock size={24} />
                    <Typography variant="h6">Priority / Express Shipping</Typography>
                  </Box>
                  <List dense>
                    <ListItem>
                      <ListItemText
                        primary="Delivery Timeline"
                        secondary="2–3 business days (select locations)"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Charges"
                        secondary="₹500 flat fee"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Faster Processing"
                        secondary="Orders prioritized for dispatch"
                      />
                    </ListItem>
                  </List>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* ================= INTERNATIONAL SHIPPING ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h4"
              sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}
            >
              <Globe size={28} />
              2. International Shipping
            </Typography>

            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
              Meenakshi Jewels offers international shipping to select countries.
              Delivery timelines and charges vary based on destination.
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Estimated Delivery"
                  secondary="7–14 business days"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Shipping Charges"
                  secondary="Calculated at checkout"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Customs & Duties"
                  secondary="Payable by the customer as per local regulations"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= ORDER PROCESSING ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h4"
              sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}
            >
              <Clock size={28} />
              3. Order Processing Timeline
            </Typography>

            <Grid container spacing={2}>
              {[
                { step: 'Order Confirmation', desc: 'Instant confirmation via email & SMS' },
                { step: 'Quality Inspection', desc: 'Thorough quality and purity checks' },
                { step: 'Secure Packaging', desc: 'Tamper-proof and discreet packaging' },
                { step: 'Dispatch', desc: 'Tracking details shared upon shipment' },
                { step: 'Delivery', desc: 'Signature required for high-value items' }
              ].map((item, idx) => (
                <Grid item xs={12} key={idx}>
                  <Paper sx={{ p: 2, display: 'flex', gap: 3 }}>
                    <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main', fontWeight: 600 }}>
                      {idx + 1}
                    </Avatar>
                    <Box>
                      <Typography variant="h6">{item.step}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.desc}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* ================= SECURITY ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h4"
              sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}
            >
              <ShieldCheck size={28} />
              4. Package Security & Insurance
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Fully Insured Shipments"
                  secondary="Coverage for full product value"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Discreet Packaging"
                  secondary="No branding visible on outer packaging"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Signature on Delivery"
                  secondary="Mandatory for high-value orders"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= DELIVERY ISSUES ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              5. Delivery Issues & Support
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Missed Delivery"
                  secondary="Courier will attempt delivery up to three times"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Incorrect Address"
                  secondary="Please contact us immediately for corrections"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Damaged or Missing Package"
                  secondary="Report within 48 hours with photos"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= BUSINESS DAYS ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              6. Business Days & Holidays
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Orders are processed Monday to Saturday, excluding public holidays.
              Orders placed on holidays will be processed on the next business day.
            </Typography>
          </Box>

          {/* ================= CONTACT ================= */}
          <Box sx={{ p: 4, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography
              variant="h4"
              sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}
            >
              <Truck size={28} />
              Need Help With Shipping?
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6">Email Support</Typography>
                <Typography>shipping@meenakshijewels.com</Typography>
                <Typography variant="body2" color="text.secondary">
                  Response within 24 hours
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6">Phone Support</Typography>
                <Typography>+91 9XXXXXXXXX</Typography>
                <Typography variant="body2" color="text.secondary">
                  Mon–Sat | 9:30 AM – 7:00 PM IST
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Paper>

        {/* ================= QUICK FACTS ================= */}
        <Paper sx={{ p: 4, bgcolor: 'primary.light' }}>
          <Typography
            variant="h5"
            sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}
          >
            <Package size={24} />
            Shipping at a Glance
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <Typography variant="h4" fontWeight={700}>Free</Typography>
              <Typography>India Shipping</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="h4" fontWeight={700}>5–7 Days</Typography>
              <Typography>Standard Delivery</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="h4" fontWeight={700}>Insured</Typography>
              <Typography>All Orders</Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="h4" fontWeight={700}>Secure</Typography>
              <Typography>Packaging</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default ShippingPolicy;
