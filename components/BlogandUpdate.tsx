import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Divider
} from '@mui/material';

import { ArrowForward } from '@mui/icons-material';
import { getAllBlogs } from '../api';
import { useNavigate } from 'react-router-dom';

const IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/blog/image/';

function stripHtml(html = '') {
  return html.replace(/<[^>]*>/g, '').slice(0, 140) + '...';
}

function BlogandUpdate() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getAllBlogs();
        const result = response?.data;

        if (
          result?.success &&
          result?.data &&
          Array.isArray(result.data.blogs)
        ) {
          setBlogs(result.data.blogs);
        } else {
          setBlogs([]);
        }
      } catch (err) {
        console.error('Blog fetch error:', err);
        setBlogs([]);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <Box sx={{ py: 2, px: { xs: 2, md: 4 } }}>
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '2rem', md: '2.5rem' },
          fontWeight: 700,
          color: 'primary.main',
          textAlign: 'center',
          mb: 1
        }}
      >
        Blogs & Updates
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
        <Divider sx={{ width: 100, height: 4, bgcolor: 'secondary.main', borderRadius: 2 }} />
      </Box>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        {blogs.slice(0, 3).map(blog => (
          <Grid item xs={12} md={4} key={blog.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                borderRadius: 2, // Slightly rounded corners for a modern feel
                boxShadow: 3
              }}
            >
              {/* Image Container with Fixed Aspect Ratio */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',   // ✅ responsive height
                  overflow: 'hidden',
                  bgcolor: 'grey.100'
                }}
              >

                <Box
                  component="img"
                  src={
                    blog.image
                      ? `${IMAGE_BASE}${blog.image}`
                      : 'https://via.placeholder.com/600x400?text=No+Image'
                  }
                  alt={blog.title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover', // This is the magic line for fitting
                    display: 'block',
                    transition: 'transform 0.5s ease',
                    '&:hover': {
                      transform: 'scale(1.08)'
                    }
                  }}
                />

                {blog.category_name && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      bgcolor: 'primary.main',
                      color: 'white',
                      px: 2,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      zIndex: 2
                    }}
                  >
                    {blog.category_name}
                  </Box>
                )}
              </Box>

              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    mb: 1,
                    minHeight: '3rem',
                    fontSize: '1.1rem',
                    lineHeight: 1.3,
                    // Keep titles to 2 lines for uniformity
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {blog.title}
                </Typography>

                <Divider sx={{ mb: 2, opacity: 0.6 }} />

                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.6,
                    // Keep descriptions uniform
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {stripHtml(blog.description)}
                </Typography>
              </CardContent>

              <CardActions sx={{ p: 3, pt: 0 }}>
                <Button
                  onClick={() => navigate(`/blogs-overview/${blog.id}`)}
                  endIcon={<ArrowForward />}
                  sx={{
                    color: 'secondary.main',
                    fontWeight: 600,
                    textTransform: 'none',
                    p: 0,
                    '&:hover': {
                      bgcolor: 'transparent',
                      '& .MuiButton-endIcon': { transform: 'translateX(4px)' }
                    },
                    '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' }
                  }}
                >
                  Read Full Article
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: 'center' }}>
        <Button
         onClick={() => navigate('/all-blogs')}
          variant="outlined"
          sx={{
            px: 6,
            py: 1.5,
            borderColor: 'primary.main',
            color: 'primary.main',
            borderWidth: 2,
            fontWeight: 600,
            '&:hover': {
              borderWidth: 2,
              bgcolor: 'rgba(var(--primary-rgb), 0.04)'
            }
          }}
        >
          VIEW ALL
        </Button>
      </Box>
    </Box>
  );
}

export default BlogandUpdate;