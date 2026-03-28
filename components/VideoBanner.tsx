import React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { Play } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const VideoBanner: React.FC = () => {
  return (
    <Box component="section" sx={{ position: 'relative', height: { xs: 500, md: 700 }, overflow: 'hidden', bgcolor: 'black' }}>
      {/* Background Video */}
      <Box 
        component="video"
         preload="metadata" 
        autoPlay 
        loop 
        muted 
        playsInline
        poster="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1920"
        sx={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover', 
          opacity: 0.6 
        }}
      >
        <source src="https://videos.pexels.com/video-files/2675508/2675508-uhd_2560_1440_24fps.mp4" type="video/mp4" />
      </Box>

      {/* Content Overlay */}
      <Container maxWidth="lg" sx={{ position: 'relative', height: '100%', zIndex: 2 }}>
        <Stack 
          justifyContent="center" 
          alignItems="center" 
          sx={{ height: '100%', textAlign: 'center', color: 'white', px: 2 }}
        >
          <Box sx={{ border: 1, borderColor: 'rgba(255,255,255,0.3)', px: 2, py: 1, mb: 3, backdropFilter: 'blur(4px)' }}>
            <Typography variant="overline" sx={{ letterSpacing: 4, fontWeight: 'bold', fontSize: { xs: '0.7rem', md: '0.875rem' } }}>Behind the Shine</Typography>
          </Box>
          
          <Typography variant="h2" sx={{ mb: 2, fontSize: { xs: '2.5rem', md: '4rem' } }}>
            Craftsmanship in Motion
          </Typography>
          
          <Typography variant="h6" sx={{ mb: 5, maxWidth: 600, fontWeight: 300, opacity: 0.9, fontSize: { xs: '1rem', md: '1.25rem' } }}>
            Witness the meticulous artistry that goes into every curve, every cut, and every setting of a Lumière masterpiece.
          </Typography>

          {/* <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} width={{ xs: '100%', sm: 'auto' }}>
             <Button 
                variant="contained" 
                size="large" 
                sx={{ 
                  bgcolor: 'white', 
                  color: 'primary.main', 
                  px: 4,
                  py: 1.5,
                  '&:hover': { bgcolor: 'grey.100' },
                  width: { xs: '100%', sm: 'auto' }
                }}
             >
                View Collection
             </Button>
             <Button 
                variant="outlined" 
                size="large" 
                startIcon={<Play size={20} fill="currentColor" />}
                sx={{ 
                  color: 'white', 
                  borderColor: 'white', 
                  px: 4,
                  py: 1.5,
                  '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                  width: { xs: '100%', sm: 'auto' }
                }}
             >
                Watch Film
             </Button>
          </Stack> */}
        </Stack>
      </Container>
    </Box>
  );
};

export default VideoBanner;