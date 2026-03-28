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
  Calendar,
  User,
  ArrowRight,
  BookOpen,
  Clock
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const Blog: React.FC = () => {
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
            MEENAKSHI JEWELS BLOG
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Stories of Gold, Diamonds & Tradition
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
            Expert insights, care guides, bridal inspirations, and timeless
            jewelry knowledge from Meenakshi Jewels
          </Typography>
        </Container>
      </Box>

      {/* ================= FEATURED POST ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Paper sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: 3, mb: 8 }}>
          <Grid container>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1200"
                alt="Gold & Diamond Guide"
                sx={{ width: '100%', height: { xs: 300, md: 400 }, objectFit: 'cover' }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ p: { xs: 4, md: 6 }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Chip label="FEATURED" color="primary" sx={{ mb: 3, fontWeight: 600 }} />

                <Typography variant="h3" sx={{ mb: 3, fontFamily: "'Playfair Display', serif" }}>
                  A Complete Guide to Buying Gold & Diamond Jewelry
                </Typography>

                <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', lineHeight: 1.8 }}>
                  Understand purity, certifications, pricing, and craftsmanship
                  to make confident jewelry purchases for every occasion.
                </Typography>

                <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Calendar size={16} />
                    <Typography variant="body2">June 10, 2024</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Clock size={16} />
                    <Typography variant="body2">9 min read</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <User size={16} />
                    <Typography variant="body2">Meenakshi Jewels Team</Typography>
                  </Stack>
                </Stack>

                <Button
                  component={RouterLink}
                  to="/blog/gold-diamond-buying-guide"
                  variant="contained"
                  endIcon={<ArrowRight />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Read Article
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= LATEST ARTICLES ================= */}
        <Typography variant="h3" sx={{ mb: 4, fontFamily: "'Playfair Display', serif" }}>
          Latest Articles
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              id: 1,
              title: 'How to Care for Your Gold Jewelry',
              excerpt: 'Simple and effective tips to maintain shine, purity, and beauty of gold ornaments.',
              image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
              date: 'May 28, 2024',
              readTime: '5 min',
              category: 'Care Tips'
            },
            {
              id: 2,
              title: 'Understanding Gold Purity: 22K vs 24K',
              excerpt: 'Learn the difference between gold purities and which one suits your needs best.',
              image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
              date: 'May 20, 2024',
              readTime: '6 min',
              category: 'Education'
            },
            {
              id: 3,
              title: 'Bridal Jewelry Trends for the Wedding Season',
              excerpt: 'Explore traditional and modern bridal jewelry styles loved by today’s brides.',
              image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
              date: 'May 12, 2024',
              readTime: '7 min',
              category: 'Bridal'
            },
            {
              id: 4,
              title: 'How to Choose the Perfect Diamond',
              excerpt: 'A clear guide to diamond cut, clarity, color, and certification.',
              image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800',
              date: 'May 5, 2024',
              readTime: '8 min',
              category: 'Diamonds'
            },
            {
              id: 5,
              title: 'Daily Wear vs Occasion Jewelry',
              excerpt: 'Find the right balance between comfort, elegance, and durability.',
              image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&q=80&w=800',
              date: 'Apr 28, 2024',
              readTime: '4 min',
              category: 'Style Guide'
            },
            {
              id: 6,
              title: 'Why Certification Matters in Jewelry',
              excerpt: 'Know why BIS Hallmark and diamond certification are essential.',
              image: 'https://images.unsplash.com/photo-1615655114865-4cc1bda5901e?auto=format&fit=crop&q=80&w=800',
              date: 'Apr 20, 2024',
              readTime: '6 min',
              category: 'Trust & Purity'
            }
          ].map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', '&:hover': { transform: 'translateY(-6px)', boxShadow: 6 } }}>
                <Box component="img" src={post.image} alt={post.title} sx={{ width: '100%', height: 200, objectFit: 'cover' }} />
                <Box sx={{ p: 3, flexGrow: 1 }}>
                  <Chip label={post.category} size="small" sx={{ mb: 2, bgcolor: 'primary.light', color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>{post.title}</Typography>
                  <Typography variant="body2" sx={{ my: 2, color: 'text.secondary' }}>{post.excerpt}</Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Calendar size={14} />
                      <Typography variant="caption">{post.date}</Typography>
                    </Stack>
                    <Button component={RouterLink} to={`/blog/${post.id}`} size="small" endIcon={<ArrowRight size={16} />}>
                      Read
                    </Button>
                  </Stack>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* ================= NEWSLETTER ================= */}
        <Box sx={{ bgcolor: 'grey.50', py: { xs: 8, md: 12 }, mt: 10 }}>
          <Container maxWidth="md" sx={{ textAlign: 'center' }}>
            <BookOpen size={48} color="#103178" style={{ marginBottom: 24 }} />
            <Typography variant="h3" sx={{ mb: 3, fontFamily: "'Playfair Display', serif" }}>
              Stay Connected with Meenakshi Jewels
            </Typography>
            <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
              Get expert jewelry advice, bridal inspirations, and exclusive offers straight to your inbox.
            </Typography>
            {/* <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  padding: '16px 20px',
                  borderRadius: 4,
                  border: '1px solid #ddd',
                  fontSize: '1rem',
                  minWidth: 280
                }}
              />
              <Button variant="contained" size="large" sx={{ px: 6 }}>
                Subscribe
              </Button>
            </Stack> */}
          </Container>
        </Box>
      </Container>
    </Box>
  );
};

export default Blog;
