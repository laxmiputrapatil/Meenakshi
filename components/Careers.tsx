import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Avatar,
  Paper,
  Chip
} from '@mui/material';
import {
  Briefcase,
  Award,
  Globe,
  TrendingUp,
  Heart,
  Clock,
  MapPin,
  DollarSign,
  Calendar
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const Careers: React.FC = () => {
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
            CAREERS AT MEENAKSHI JEWELS
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Build Your Career in Fine Jewelry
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
            Join a legacy of purity, craftsmanship, and trust that has shaped
            generations of beautiful jewelry
          </Typography>
        </Container>
      </Box>

      {/* ================= WHY WORK WITH US ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              variant="h3"
              sx={{
                mb: 4,
                color: 'primary.main',
                fontFamily: "'Playfair Display', serif"
              }}
            >
              Why Join Meenakshi Jewels?
            </Typography>

            <Typography
              variant="body1"
              paragraph
              sx={{ lineHeight: 1.8, color: 'text.secondary', mb: 3 }}
            >
              At Meenakshi Jewels, we believe that exceptional jewelry is created
              by passionate people. Our team is built on trust, tradition, and
              mutual respect — where every artisan, designer, and professional
              plays a vital role.
            </Typography>

            <Typography
              variant="body1"
              paragraph
              sx={{ lineHeight: 1.8, color: 'text.secondary' }}
            >
              Whether you are an experienced karigar or a professional looking
              to grow in the jewelry industry, we provide a supportive
              environment that values learning, dedication, and excellence.
            </Typography>

            <Button
              component={RouterLink}
              to="#open-positions"
              variant="contained"
              size="large"
              sx={{ mt: 3 }}
            >
              View Open Positions
            </Button>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1000"
              alt="Meenakshi Jewels Team"
              sx={{
                width: '100%',
                borderRadius: 2,
                boxShadow: 3,
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'scale(1.02)' }
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* ================= BENEFITS ================= */}
      <Box sx={{ bgcolor: 'grey.50', py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            align="center"
            sx={{ mb: 2, fontFamily: "'Playfair Display', serif" }}
          >
            Why You’ll Love Working Here
          </Typography>

          <Typography
            variant="body1"
            align="center"
            sx={{
              mb: 6,
              color: 'text.secondary',
              maxWidth: 800,
              mx: 'auto'
            }}
          >
            We care for our people just as much as we care for our craftsmanship
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                icon: DollarSign,
                title: 'Fair & Timely Compensation',
                desc: 'Competitive salary with performance-based incentives.'
              },
              {
                icon: Heart,
                title: 'Health & Wellbeing',
                desc: 'Medical support and a positive, respectful work environment.'
              },
              {
                icon: Calendar,
                title: 'Work-Life Balance',
                desc: 'Paid holidays, leave benefits, and festival time-offs.'
              },
              {
                icon: Award,
                title: 'Skill Development',
                desc: 'Training programs to enhance craftsmanship and professional growth.'
              },
              {
                icon: TrendingUp,
                title: 'Career Progression',
                desc: 'Clear growth paths within the organization.'
              },
              {
                icon: Globe,
                title: 'Industry Exposure',
                desc: 'Work with premium designs and evolving jewelry trends.'
              }
            ].map((benefit, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6
                    }
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: 'primary.light',
                      color: 'primary.main',
                      width: 60,
                      height: 60,
                      mb: 3,
                      mx: 'auto'
                    }}
                  >
                    <benefit.icon size={28} />
                  </Avatar>

                  <Typography variant="h6" sx={{ fontWeight: 600 }} gutterBottom>
                    {benefit.title}
                  </Typography>

                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {benefit.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ================= OPEN POSITIONS ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }} id="open-positions">
        <Typography
          variant="h3"
          align="center"
          sx={{ mb: 2, fontFamily: "'Playfair Display', serif" }}
        >
          Current Openings
        </Typography>

        <Typography
          variant="body1"
          align="center"
          sx={{ mb: 6, color: 'text.secondary' }}
        >
          Explore opportunities to grow with Meenakshi Jewels
        </Typography>

        <Grid container spacing={3}>
          {[
            {
              title: 'Senior Jewelry Designer',
              department: 'Design',
              location: 'Mumbai',
              type: 'Full-time',
              experience: '5+ years',
              posted: '3 days ago'
            },
            {
              title: 'Goldsmith / Karigar',
              department: 'Manufacturing',
              location: 'Mumbai',
              type: 'Full-time',
              experience: '3+ years',
              posted: '1 week ago'
            },
            {
              title: 'Sales Executive',
              department: 'Retail',
              location: 'Pune',
              type: 'Full-time',
              experience: '1+ year',
              posted: '4 days ago'
            },
            {
              title: 'Gemologist',
              department: 'Quality & Certification',
              location: 'Mumbai',
              type: 'Full-time',
              experience: '3+ years',
              posted: '2 weeks ago'
            }
          ].map((position, idx) => (
            <Grid item xs={12} key={idx}>
              <Paper
                sx={{
                  p: 4,
                  '&:hover': { transform: 'translateX(6px)', boxShadow: 4 }
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {position.title}
                    </Typography>
                    <Stack direction="row" spacing={2} flexWrap="wrap">
                      <Chip label={position.department} size="small" />
                      <Stack direction="row" spacing={1} alignItems="center">
                        <MapPin size={14} />
                        <Typography variant="body2">{position.location}</Typography>
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Briefcase size={14} />
                        <Typography variant="body2">{position.type}</Typography>
                      </Stack>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Award size={14} />
                      <Typography variant="body2">{position.experience}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                      <Clock size={14} />
                      <Typography variant="body2">Posted {position.posted}</Typography>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} md={3} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                    <Button
                      component={RouterLink}
                      to={`/careers/apply/${position.title.toLowerCase().replace(/ /g, '-')}`}
                      variant="contained"
                    >
                      Apply Now
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ================= CTA ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 }, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 3, fontFamily: "'Playfair Display', serif" }}>
          Start Your Journey with Meenakshi Jewels
        </Typography>
        <Typography
          variant="body1"
          sx={{ mb: 6, color: 'text.secondary', maxWidth: 600, mx: 'auto' }}
        >
          Even if you don’t see a suitable role today, we welcome passionate
          individuals to connect with us.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
          <Button component={RouterLink} to="#open-positions" variant="contained" size="large">
            View Openings
          </Button>
          <Button component={RouterLink} to="/careers/contact" variant="outlined" size="large">
            Contact HR
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default Careers;
