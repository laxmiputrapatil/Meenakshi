import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Box,
  Chip,
  Button
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getAllBlogs } from '@/api';

/* 👇 adjust if backend changes */
const BLOG_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/blog/image/';

interface Blog {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  category_name: string;
  writer: string | null;
  publish_date: string;
}

const AllBlogs: React.FC = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getAllBlogs();
      const data = res?.data;

      console.log('BLOG API FULL RESPONSE:', data);

      // ✅ Correct extraction
      const blogsArray = Array.isArray(data?.data?.blogs)
        ? data.data.blogs
        : [];

      if (!data?.success) {
        throw new Error('Invalid blog response');
      }

      setBlogs(blogsArray);
    } catch (err) {
      console.error(err);
      setError('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={700} mb={4}>
        Blogs
      </Typography>

      <Grid container spacing={4}>
        {blogs.map((blog) => (
          <Grid item xs={12} sm={6} md={4} key={blog.id}>
            <Card
              onClick={() => navigate(`/blogs/${blog.slug}`)}
              sx={{
                height: '100%',
                cursor: 'pointer',
                borderRadius: 3,
                overflow: 'hidden',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.12)'
                }
              }}
            >
              {/* Blog Image */}
              <Box
                sx={{
                  height: 200,
                  bgcolor: '#f5f5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={
                    blog.image
                      ? `${BLOG_IMAGE_BASE}${blog.image}`
                      : '/placeholder.png'
                  }
                  alt={blog.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </Box>

              <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Category */}
                <Chip
                  label={blog.category_name}
                  size="small"
                  sx={{ mb: 1, alignSelf: 'flex-start' }}
                />

                {/* Title */}
                <Typography
                  variant="h6"
                  fontWeight={600}
                  gutterBottom
                  sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {blog.title}
                </Typography>

                {/* Description */}
                <Box
                  sx={{
                    color: 'text.secondary',
                    fontSize: 14,
                    lineHeight: 1.6,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    mb: 2
                  }}
                  dangerouslySetInnerHTML={{ __html: blog.description }}
                />

                {/* Meta */}
                <Typography variant="caption" color="text.secondary" mb={2}>
                  {blog.writer || 'Admin'} •{' '}
                  {new Date(blog.publish_date).toLocaleDateString()}
                </Typography>

                {/* Push button to bottom */}
                <Box sx={{ mt: 'auto' }}>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation(); // 🔥 prevents card click
                      navigate(`/blogs/${blog.slug}`);
                    }}
                  >
                    Read Full Article
                  </Button>
                </Box>
              </CardContent>

            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AllBlogs;
