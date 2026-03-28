import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  CircularProgress
} from '@mui/material';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../api';

const AboutUs: React.FC = () => {
  const { slug } = useParams(); // ✅ get slug from URL

  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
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
              Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
            },
          }
        );

        const result = response.data;

        console.log("description", result)

        if (result?.success) {
          const pages = result?.data || [];

          // ✅ find page by slug
          const currentPage = pages.find(
            (p: any) => p.slug === slug
          );

          setPage(currentPage);
        }
      } catch (error) {
        console.error("Page fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  // ✅ loader
  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  // ❌ page not found
  if (!page) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <Typography variant="h5">Page not found</Typography>
      </Box>
    );
  }

  // ✅ decode HTML (important)
  const decodedHTML = page.description
    ?.replace(/&lt;/g, "<")
    ?.replace(/&gt;/g, ">");

  return (
    <Box sx={{ bgcolor: 'white' }}>

      {/* HERO */}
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
            {page.title}
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontFamily: "'Playfair Display', serif"
            }}
          >
            {page.title.split("–")[0]}
          </Typography>
        </Container>
      </Box>

      {/* CONTENT */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box
          sx={{
            lineHeight: 1.8,
            color: 'text.secondary',
            '& h3': {
              color: 'primary.main',
              mt: 3
            }
          }}
          dangerouslySetInnerHTML={{ __html: decodedHTML }}
        />
      </Container>

    </Box>
  );
};

export default AboutUs;