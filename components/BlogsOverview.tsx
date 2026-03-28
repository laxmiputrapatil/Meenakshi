import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Divider
} from '@mui/material';
import axios from 'axios';
import { BASE_URL } from '../api';

const IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/blog/image/';

interface BlogData {
  id: string;
  title: string;
  description: string;
  image: string;
  image_storage_type: string;
  publish_date: string;
  category_name: string;
}

const BlogsOverview: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [blog, setBlog] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchBlogOverview = async () => {
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append('programType', 'getBlogOverview');
        formData.append(
          'authToken',
          localStorage.getItem('authToken') || 'Guest'
        );
        formData.append('id', id);

        const res = await axios.post(
          `${BASE_URL}/ecom/blogs`,
          formData,
          {
            headers: {
              Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
            }
          }
        );

        if (res?.data?.success) {
          setBlog(res.data.data);
        } else {
          setError('Blog not found');
        }
      } catch (err) {
        console.error('Blog overview fetch error:', err);
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogOverview();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !blog) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">{error || 'Blog not found'}</Typography>
      </Container>
    );
  }

const imageUrl =
  blog.image && blog.image_storage_type === 'public'
    ? `${IMAGE_BASE}${blog.image}`
    : blog.image;


  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      {/* CATEGORY */}
      <Typography
        variant="overline"
        color="secondary.main"
        fontWeight={700}
        sx={{ letterSpacing: 2 }}
      >
        {blog.category_name}
      </Typography>

      {/* TITLE */}
      <Typography
        variant="h3"
        fontWeight={700}
        sx={{ mt: 1, mb: 2 }}
      >
        {blog.title}
      </Typography>

      {/* DATE */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Published on {new Date(blog.publish_date).toDateString()}
      </Typography>

      {/* IMAGE */}
      {imageUrl && (
        <Box
          component="img"
          src={imageUrl}
          alt={blog.title}
          sx={{
            width: '100%',
            borderRadius: 3,
            mb: 4,
            objectFit: 'cover'
          }}
        />
      )}

      <Divider sx={{ mb: 4 }} />

      {/* DESCRIPTION (HTML FROM API) */}
      <Box
        sx={{
          '& p': { mb: 2, lineHeight: 1.8 },
          '& h2': { mt: 4, mb: 2, fontWeight: 700 },
          '& a': { color: 'secondary.main', fontWeight: 600 }
        }}
        dangerouslySetInnerHTML={{ __html: blog.description }}
      />
    </Container>
  );
};

export default BlogsOverview;
