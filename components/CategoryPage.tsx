import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  useTheme,
  Paper
} from '@mui/material';
import { ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../types';

/* ===========================
   BASE URL
=========================== */
export const BASE_URL = 'http://192.168.1.103:3012';

/* ===========================
   TYPES
=========================== */
interface ApiProduct {
  id: number;
  name: string;
  slug: string;
  unit_price: number;
  thumbnail: string;
  images: string;
  categoryName: string;
  subCategoryName: string | null;
}

interface CategoryInfo {
  id: number;
  name: string;
  image: string;
  description: string;
}

interface SubCategory {
  id: number;
  name: string;
  slug?: string;
  icon?: string;
}

/* ===========================
   COMPONENT
=========================== */
const CategoryPage: React.FC<{
  addToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}> = ({ addToCart, onQuickView }) => {
  const { slug } = useParams<{ slug: string }>();
  const theme = useTheme();

  const [products, setProducts] = useState<Product[]>([]);
  const [categoryInfo, setCategoryInfo] = useState<CategoryInfo | null>(null);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  /* ===========================
     FETCH CATEGORY DETAILS
  ============================ */
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/public/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            programType: 'getCategoryDetails'
          })
        });

        const result = await res.json();

        if (result?.success && Array.isArray(result.data)) {
          const current = result.data.find(
            (c: any) =>
              c.slug?.toLowerCase() === slug?.toLowerCase() ||
              c.name?.toLowerCase().replace(/\s+/g, '-') === slug
          );

          if (current) {
            setCategoryInfo({
              id: current.id,
              name: current.name,
              image: current.image
                ? `${BASE_URL}/uploads/${current.image}`
                : 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338',
              description: current.description || `${current.name} collection`
            });
          }
        }
      } catch (err) {
        console.error('Category fetch error', err);
      }
    };

    fetchCategory();
  }, [slug]);

  /* ===========================
     FETCH SUB CATEGORIES
  ============================ */
  useEffect(() => {
    if (!categoryInfo?.id) return;

    const fetchSubCategories = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/public/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            programType: 'getSubAndSubSubCategory',
            id: categoryInfo.id
          })
        });

        const result = await res.json();

        if (
          result?.success &&
          result?.data?.category?.subCategories
        ) {
          setSubCategories(result.data.category.subCategories);
        } else {
          setSubCategories([]);
        }
      } catch (err) {
        console.error('Sub category error', err);
      }
    };

    fetchSubCategories();
  }, [categoryInfo?.id]);

  /* ===========================
     FETCH PRODUCTS
  ============================ */
  useEffect(() => {
    if (!slug) return;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${BASE_URL}/api/public/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            programType: 'getProductDetails'
          })
        });

        const result = await res.json();

        if (result?.success && Array.isArray(result.data)) {
          let mapped: Product[] = result.data.map((item: ApiProduct) => {
            const images = JSON.parse(item.images || '[]');
            return {
              id: item.id,
              name: item.name,
              slug: item.slug,
              price: item.unit_price,
              image: item.thumbnail
                ? `${BASE_URL}/uploads/${item.thumbnail}`
                : images[0]
                ? `${BASE_URL}/uploads/${images[0].image_name}`
                : '',
              category: item.categoryName,
              subCategory: item.subCategoryName
            };
          });

          // filter by category
          mapped = mapped.filter(
            p => p.category.toLowerCase() === slug.toLowerCase()
          );

          // filter by sub category
          if (selectedSubCategory) {
            mapped = mapped.filter(
              p =>
                p.subCategory &&
                p.subCategory
                  .toLowerCase()
                  .replace(/\s+/g, '-') === selectedSubCategory
            );
          }

          setProducts(mapped);
        }
      } catch (err) {
        console.error('Product fetch error', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug, selectedSubCategory]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 8 }}>
      {/* ================= HERO ================= */}
      <Box sx={{ height: 260, position: 'relative', mb: 4 }}>
        <Box
          component="img"
          src={categoryInfo?.image}
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Typography variant="h3" color="white">
            {categoryInfo?.name}
          </Typography>
        </Box>
      </Box>

      <Container maxWidth="lg">
        {/* ================= SUB CATEGORIES ================= */}
        {subCategories.length > 0 && (
          <Box mb={5}>
            <Typography variant="h6" fontWeight={700} mb={2}>
              Shop by Sub Category
            </Typography>

            <Grid container spacing={2}>
              {subCategories.map(sub => {
                const slugified = sub.name
                  .toLowerCase()
                  .replace(/\s+/g, '-');

                return (
                  <Grid item xs={6} sm={4} md={3} key={sub.id}>
                    <Button
                      fullWidth
                      variant={
                        selectedSubCategory === slugified
                          ? 'contained'
                          : 'outlined'
                      }
                      onClick={() =>
                        setSelectedSubCategory(
                          selectedSubCategory === slugified
                            ? null
                            : slugified
                        )
                      }
                      sx={{ py: 1.5, fontWeight: 600 }}
                    >
                      {sub.name}
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        )}

        {/* ================= PRODUCTS ================= */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Typography fontWeight={600}>
            {products.length} Products
          </Typography>
          <Button endIcon={<ChevronDown size={16} />}>
            Sort By
          </Button>
        </Box>

        {products.length > 0 ? (
          <Grid container spacing={3}>
            {products.map(product => (
              <Grid item xs={6} sm={4} md={3} key={product.id}>
                <ProductCard
                  product={product}
                  addToCart={addToCart}
                  onQuickView={onQuickView}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Paper sx={{ py: 8, textAlign: 'center' }}>
            <Typography>No products found</Typography>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default CategoryPage;
