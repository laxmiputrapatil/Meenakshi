import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import { ShieldCheck, Lock, Eye, Mail, Phone, Globe } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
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
            PRIVACY POLICY
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Your Privacy & Trust Matter to Us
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
            Meenakshi Jewels is committed to protecting your personal information
            and maintaining complete transparency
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
            At <strong>Meenakshi Jewels</strong>, we respect your privacy and value the trust you place in us.
            This Privacy Policy explains how we collect, use, protect, and share your personal information
            when you visit our website, interact with us, or purchase our jewelry.
          </Typography>

          {/* ================= INFO WE COLLECT ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <ShieldCheck size={28} />
              1. Information We Collect
            </Typography>

            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
              We collect information that you voluntarily provide when you:
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Place an order or create an account"
                  secondary="Name, phone number, email address, billing and shipping address, payment details"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Contact our support team"
                  secondary="Contact details and communication history"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Subscribe to updates or offers"
                  secondary="Email address and preferences"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Visit our website"
                  secondary="IP address, device details, and browsing behavior (via cookies)"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= USE OF INFORMATION ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Eye size={28} />
              2. How We Use Your Information
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Order processing & delivery"
                  secondary="To confirm, process, and deliver your jewelry orders"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Customer support"
                  secondary="To respond to queries, service requests, or complaints"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Communication"
                  secondary="Order updates, service notifications, and promotional messages (only if opted-in)"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Improvement & analytics"
                  secondary="To enhance website experience, services, and security"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= SHARING ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Globe size={28} />
              3. Information Sharing
            </Typography>

            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
              We do <strong>not sell or rent</strong> your personal information. Data may be shared only with:
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Trusted service partners"
                  secondary="Payment gateways, logistics partners, and IT providers"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Legal authorities"
                  secondary="If required by law or regulatory compliance"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= SECURITY ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Lock size={28} />
              4. Data Security
            </Typography>

            <List>
              <ListItem>
                <ListItemText
                  primary="Secure encryption"
                  secondary="SSL-protected communication"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Safe payment processing"
                  secondary="PCI-DSS compliant payment gateways"
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Restricted access"
                  secondary="Authorized personnel only"
                />
              </ListItem>
            </List>
          </Box>

          {/* ================= USER RIGHTS ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              5. Your Rights
            </Typography>

            <List>
              <ListItem>
                <ListItemText primary="Access or update your personal information" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Request deletion of your data (subject to legal requirements)" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Opt out of marketing communications at any time" />
              </ListItem>
            </List>
          </Box>

          {/* ================= COOKIES ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              6. Cookies & Tracking
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              We use cookies to improve functionality and analyze traffic.
              You can manage cookie preferences through your browser settings.
            </Typography>
          </Box>

          {/* ================= CHILDREN ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              7. Children’s Privacy
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Our services are not intended for children under 13 years of age.
            </Typography>
          </Box>

          {/* ================= UPDATES ================= */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
              8. Policy Updates
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              We may update this policy periodically. Changes will be posted on this page.
            </Typography>
          </Box>

          {/* ================= CONTACT ================= */}
          <Box sx={{ p: 4, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              <Mail size={28} />
              9. Contact Us
            </Typography>

            <List>
              <ListItem>
                <Phone size={20} style={{ marginRight: 12 }} />
                <ListItemText primary="Phone" secondary="+91 9XXXXXXXXX" />
              </ListItem>
              <ListItem>
                <Mail size={20} style={{ marginRight: 12 }} />
                <ListItemText primary="Email" secondary="privacy@meenakshijewels.com" />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Address"
                  secondary="Meenakshi Jewels, Maharashtra, India"
                />
              </ListItem>
            </List>
          </Box>
        </Paper>

        {/* ================= SUMMARY ================= */}
        <Paper sx={{ p: 4, bgcolor: 'primary.light' }}>
          <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
            <ShieldCheck size={24} />
            Privacy at a Glance
          </Typography>

          <List dense>
            <ListItem><ListItemText primary="We collect only necessary information" /></ListItem>
            <Divider />
            <ListItem><ListItemText primary="Your data is securely protected" /></ListItem>
            <Divider />
            <ListItem><ListItemText primary="We never sell your personal data" /></ListItem>
            <Divider />
            <ListItem><ListItemText primary="You remain in control of your information" /></ListItem>
          </List>
        </Paper>
      </Container>
    </Box>
  );
};

export default PrivacyPolicy;
