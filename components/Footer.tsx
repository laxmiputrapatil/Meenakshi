import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Link,
  Stack,
  TextField,
  Button
} from '@mui/material';
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import LOGO_URL from '../assets/mlogofooter.png';
import '@fortawesome/fontawesome-free/css/all.min.css';

// ✅ Import BASE URL only
import { BASE_URL } from '../api';
import axios from 'axios';

const Footer: React.FC = () => {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [socialLinks, setSocialLinks] = useState<any[]>([]);

  // ✅ API CALL INSIDE SAME FILE
  useEffect(() => {
    const fetchBusinessPages = async () => {
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append("programType", "getBusinessPages");
        formData.append(
          "authToken",
          localStorage.getItem("authToken") || ""
        );

        const response = await axios.post(
          `${BASE_URL}/ecom/settings`,
          formData,
          {
            headers: {
              Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
            },
          }
        );

        console.log("Footer API Response:", response.data);

        // ✅ CORRECT CONDITION
        if (response?.data?.success === true) {
          setPages(response?.data?.data || []);
        } else {
          setPages([]);
        }
      } catch (error) {
        console.error("Footer API Error:", error);
        setPages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessPages();
  }, []);


  useEffect(() => {
    const fetchSocialMediaLinks = async () => {
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append("programType", "getSocialMediaLinks");
        formData.append(
          "authToken",
          localStorage.getItem("authToken") || ""
        );

        const response = await axios.post(
          `${BASE_URL}/ecom/settings`,
          formData,
          {
            headers: {
              Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
            },
          }
        );

        console.log("Social API Response:", response.data);

        // ✅ CORRECT CONDITION
        if (response?.data?.success === true) {
          setSocialLinks(response?.data?.data || []);
        } else {
          setSocialLinks([]);
        }
      } catch (error) {
        console.error("Socail API Error:", error);
        setSocialLinks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSocialMediaLinks();
  }, []);
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#103178',
        color: 'white',
        py: { xs: 6, md: 8 },
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 1, md: 2 }}>

          {/* Brand Section */}
          <Grid item xs={12} lg={4}>
            <Stack direction="row" spacing={1} alignItems="center" mb={1}>
              <Box
                component="img"
                src={LOGO_URL}
                alt="Logo"
                sx={{
                  width: { xs: 300, md: 250 },
                  height: { xs: 80, md: 60 },
                  objectFit: 'cover'
                }}
              />
            </Stack>

            <Typography
              variant="body2"
              sx={{
                opacity: 0.7,
                mb: 4,
                mt: 4,
                lineHeight: 1.8
              }}
            >
              Crafting timeless elegance since 1990. We believe in the power of beauty and the stories that jewelry tells.
            </Typography>

            {/* ================= SOCIAL LINKS ================= */}
            <Stack direction="row" spacing={1}>
              {socialLinks.length > 0 ? (
                socialLinks.map((item, i) => (
                  <IconButton
                    key={i}
                    component="a"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      // border: 1,
                      // borderColor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                    size="small"
                  >
                    <i
                      className={item.icon.replace("fa ", "fa-brands ")}
                      style={{ fontSize: 16 }}
                    />
                  </IconButton>
                ))
              ) : (
                <Typography sx={{ opacity: 0.6 }}>No social links</Typography>
              )}
            </Stack>

          </Grid>



          {/* Dynamic Links */}
          <Grid item xs={6} md={3} lg={2}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                borderLeft: 4,
                borderColor: '#e5d187',
                pl: 2
              }}
            >
              Quick Links
            </Typography>



            <Stack spacing={1.5}>
              {loading ? (
                <Typography sx={{ opacity: 0.6 }}>Loading...</Typography>
              ) : pages?.length > 0 ? (
                pages.map((page, index) => (
                  <Link
                    key={index}
                    component={RouterLink}
                    to={`/pages/${page.slug}`} // ✅ FIXED
                    color="inherit"
                    sx={{
                      opacity: 0.6,
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      '&:hover': {
                        opacity: 1,
                        color: '#e5d187',
                        transform: 'translateX(4px)',
                        transition: 'all 0.2s ease'
                      }
                    }}
                  >
                    {page.title}
                  </Link>
                ))
              ) : (
                <Typography sx={{ opacity: 0.6 }}>
                  No links found
                </Typography>
              )}
            </Stack>
          </Grid>

          {/* Customer Care */}
          <Grid item xs={6} md={3} lg={2}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                borderLeft: 4,
                borderColor: '#e5d187',
                pl: 2
              }}
            >
              Customer Care
            </Typography>

            <Stack spacing={1.5}>
              <Link
                component={RouterLink}
                to="/pages/blog"   // ✅ match your dynamic route
                color="inherit"
                sx={{
                  opacity: 0.6,
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    opacity: 1,
                    color: '#e5d187',
                    transform: 'translateX(4px)',
                    transition: 'all 0.2s ease'
                  }
                }}
              >
                Our Blogs
              </Link>

              <Link
                component={RouterLink}
                to="/pages/careers"
                color="inherit"
                sx={{
                  opacity: 0.6,
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    opacity: 1,
                    color: '#e5d187',
                    transform: 'translateX(4px)',
                    transition: 'all 0.2s ease'
                  }
                }}
              >
                Careers
              </Link>

              {/* <Link
      component={RouterLink}
      to="/pages/jewelry-care"
      color="inherit"
      sx={{
        opacity: 0.6,
        textDecoration: 'none',
        fontSize: '0.875rem',
        '&:hover': {
          opacity: 1,
          color: '#e5d187',
          transform: 'translateX(4px)',
          transition: 'all 0.2s ease'
        }
      }}
    >
      Jewelry Care Guide
    </Link> */}

              <Link
                component={RouterLink}
                to="/pages/faq"
                color="inherit"
                sx={{
                  opacity: 0.6,
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    opacity: 1,
                    color: '#e5d187',
                    transform: 'translateX(4px)',
                    transition: 'all 0.2s ease'
                  }
                }}
              >
                FAQs
              </Link>
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={6} lg={4}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                borderLeft: 4,
                borderColor: '#e5d187',
                pl: 2
              }}
            >
              Contact Us
            </Typography>

            <Stack spacing={2.5} sx={{ mb: 4, opacity: 0.7 }}>
              <Box display="flex" gap={2}>
                <MapPin size={18} color="#e5d187" />
                <Typography variant="body2">
                  Kalaburagi, Karnataka, India - 585102
                </Typography>
              </Box>

              <Box display="flex" gap={2}>
                <Phone size={18} color="#e5d187" />
                <Typography variant="body2">
                  +91 9741426899
                </Typography>
              </Box>

              <Box display="flex" gap={2}>
                <Mail size={18} color="#e5d187" />
                <Typography variant="body2">
                  info@meenakshi.com
                </Typography>
              </Box>
            </Stack>

            {/* Newsletter */}
            <Box
              sx={{
                bgcolor: 'rgba(255,255,255,0.05)',
                p: 3,
                borderRadius: 2
              }}
            >
              <Typography variant="subtitle2" gutterBottom>
                Subscribe to our Newsletter
              </Typography>

              <Stack direction="row" spacing={1}>
                <TextField
                  placeholder="Your Email"
                  fullWidth
                  size="small"
                  sx={{
                    '& input': { color: 'white' }
                  }}
                />

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: '#e5d187',
                    color: '#103178',
                    '&:hover': {
                      bgcolor: '#d4c077'
                    }
                  }}
                >
                  <ArrowRight size={18} />
                </Button>
              </Stack>

              <Typography
                variant="caption"
                sx={{ opacity: 0.6, mt: 1, display: 'block' }}
              >
                Get exclusive offers and jewelry tips
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom */}
        <Box
          sx={{
            borderTop: 1,
            borderColor: 'rgba(255,255,255,0.1)',
            mt: 6,
            pt: 4,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Typography variant="caption" sx={{ opacity: 0.5 }}>
            © 2024 Meenakshi. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;