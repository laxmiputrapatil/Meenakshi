import React, { useEffect, useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  IconButton
} from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { getCategoryDetails } from '../api';

const CATEGORY_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/category/';

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  icon_storage_type: string;
  home_status: string;
}

interface CategorySectionProps {
  onLoaded?: () => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ onLoaded }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategoryDetails();
        const data = response?.data;

        if (!data?.success || !Array.isArray(data?.data)) return;

        const homeCategories = data.data.filter(
          (cat: Category) => cat.home_status === '1'
        );

        setCategories(homeCategories);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
        onLoaded?.();
      }
    };

    fetchCategories();
  }, []);

  if (loading || !categories.length) return null;

  const enableScroll = categories.length > 5;

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;

    const scrollAmount = 300;

    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 }, bgcolor: 'white' }}>
      <Container maxWidth="lg">
        {/* HEADER */}
        <Box textAlign="center" mb={6}>
          <Typography variant="overline" color="primary" fontWeight="bold">
            Our Collections
          </Typography>

          <Typography
            variant="h3"
            gutterBottom
            sx={{ fontSize: { xs: '2rem', md: '3rem' } }}
          >
            Shop by Category
          </Typography>

          <Box
            sx={{
              width: 80,
              height: 4,
              bgcolor: 'primary.main',
              mx: 'auto',
              borderRadius: 2,
              mb: 3
            }}
          />

          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 700, mx: 'auto', fontWeight: 300 }}
          >
            Explore our wide range of exquisite jewelry, meticulously crafted
            for every occasion.
          </Typography>
        </Box>

        {/* CATEGORY WRAPPER */}
        <Box sx={{ position: 'relative' }}>
          {/* LEFT BUTTON */}
          {enableScroll && (
            <IconButton
              onClick={() => scroll('left')}
              sx={{
                display: { xs: 'none', md: 'flex' },
                position: 'absolute',
                left: -20,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'white',
                boxShadow: 2,
                zIndex: 2,
                '&:hover': { bgcolor: 'grey.100' }
              }}
            >
              <ChevronLeft />
            </IconButton>
          )}

          {/* CATEGORY LIST */}
          <Box
            ref={scrollRef}
            sx={{
              display: 'flex',
              justifyContent: enableScroll ? 'flex-start' : 'center',
              overflowX: enableScroll ? 'auto' : 'visible',
              gap: 4,
              px: enableScroll ? 2 : 0,
              scrollBehavior: 'smooth',
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none'
            }}
          >
            {categories.map(category => (
              <Box
                key={category.id}
                onClick={() => navigate(`/category/${category.slug}`)}
                sx={{
                  minWidth: enableScroll ? 180 : 'auto',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-6px)' }
                }}
              >
                {/* Changed from Avatar to Box for square/rectangle shape */}
                <Box
                  sx={{
                    width: { xs: 100, sm: 120, md: 140 },
                    height: { xs: 100, sm: 120, md: 140 },
                    mx: 'auto',
                    mb: 2,
                    borderRadius: 2, // For slightly rounded corners (use 0 for sharp corners)
                    overflow: 'hidden',
                    boxShadow: 3,
                    bgcolor: '#f5f5f5',
                    transition: 'box-shadow 0.3s ease',
                    '&:hover': {
                      boxShadow: 6
                    }
                  }}
                >
                  <Box
                    component="img"
                    src={`${CATEGORY_IMAGE_BASE}${category.icon}`}
                    alt={category.name}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/140?text=No+Image';
                    }}
                  />
                </Box>

                <Typography variant="h6" fontWeight="bold">
                  {category.name}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* RIGHT BUTTON */}
          {enableScroll && (
            <IconButton
              onClick={() => scroll('right')}
              sx={{
                display: { xs: 'none', md: 'flex' },
                position: 'absolute',
                right: -20,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'white',
                boxShadow: 2,
                zIndex: 2,
                '&:hover': { bgcolor: 'grey.100' }
              }}
            >
              <ChevronRight />
            </IconButton>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default CategorySection;