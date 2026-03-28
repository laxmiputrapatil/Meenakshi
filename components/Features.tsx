import React from 'react';
import { Box, Container, Grid, Typography, Avatar } from '@mui/material';
import { Award, Truck, RotateCcw, ShieldCheck } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    { icon: Award, title: 'Certified Jewels', desc: '100% Certified by International Standards' },
    { icon: Truck, title: 'Free Insured Shipping', desc: 'Safe delivery to your doorstep' },
    { icon: RotateCcw, title: '15-Day Returns', desc: 'No questions asked return policy' },
    { icon: ShieldCheck, title: 'Lifetime Exchange', desc: 'Exchange your old gold anytime' },
  ];

  return (
    <Box component="section" sx={{ py: 8, bgcolor: 'white', borderTop: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {features.map((feature, idx) => (
              <Grid item xs={6} md={3} key={idx} sx={{ textAlign: 'center' }}>
                <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'primary.light', color: 'primary.main' }}>
                  <feature.icon size={32} strokeWidth={1.5} />
                </Avatar>
                <Typography variant="h6" gutterBottom>{feature.title}</Typography>
                <Typography variant="body2" color="text.secondary">{feature.desc}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
    </Box>
  );
};

export default Features;