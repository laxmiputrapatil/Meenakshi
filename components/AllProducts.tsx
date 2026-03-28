import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography
} from '@mui/material';
import { toast } from 'react-toastify';

import ProductCard from './ProductCard';
import { Product } from '../types';
import { getProductDetails } from '../api';

/* ================= PRODUCT IMAGE BASE ================= */
const PRODUCT_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

function AllProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Pagination states
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const ITEMS_PER_PAGE = 4;

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async (pageNumber: number) => {
    try {
      if (pageNumber === 1) setLoading(true);
      else setLoadingMore(true);

      const response = await getProductDetails(pageNumber); // 👈 pass page
      const data = response?.data;

      console.log(`PRODUCTS PAGE ${pageNumber}:`, data);

      if (!data?.success || !Array.isArray(data.data)) {
        toast.error('Failed to load products');
        return;
      }

      const mapped: Product[] = data.data.map((item: any) => {
        let images: any[] = [];

        try {
          images = JSON.parse(item.images || '[]');
        } catch {
          images = [];
        }

        const image =
          item.thumbnail
            ? `${PRODUCT_IMAGE_BASE}${item.thumbnail}`
            : images[0]?.image_name
              ? `${PRODUCT_IMAGE_BASE}${images[0].image_name}`
              : '/placeholder-product.png';

        return {
          id: item.id,
          name: item.name,
          slug: item.slug,
          price: item.unit_price,
          category: item.categoryName,
          image
        };
      });

      // ✅ Append data (important)
      setProducts(prev =>
        pageNumber === 1 ? mapped : [...prev, ...mapped]
      );

      // ✅ Check if more pages exist
      if (mapped.length < ITEMS_PER_PAGE) {
        setHasMore(false);
      }

    } catch (err) {
      console.error('❌ FETCH ERROR:', err);
      toast.error('Something went wrong while loading products');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    fetchProducts(1);
  }, []);

  /* ================= LOAD MORE ================= */
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProducts(nextPage);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography>Loading products...</Typography>
      </Container>
    );
  }

  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Typography variant="h3" mb={4}>
          All Products
        </Typography>

        {products.length === 0 ? (
          <Typography color="text.secondary">
            No products found.
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {/* ✅ NO slice() here */}
            {products.map(product => (
              <Grid item xs={6} sm={4} md={3} key={product.id}>
                <ProductCard
                  product={product}
                  addToCart={() => { }}
                  onQuickView={() => { }}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {/* ✅ Load More Button */}
        {hasMore && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Button
              variant="outlined"
              onClick={handleLoadMore}
              disabled={loadingMore}
              sx={{
                px: 6,
                py: 1.5,
                borderRadius: 50,
                fontWeight: 600,
                textTransform: 'none',
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                  bgcolor: 'rgba(0,0,0,0.03)'
                }
              }}
            >
              {loadingMore ? 'Loading...' : 'Load More Products'}
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default AllProducts;