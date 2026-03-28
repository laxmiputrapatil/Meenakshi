import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  CircularProgress,
  Button,
  Stack,
  Fade,
  Paper
} from '@mui/material';
import {
  FavoriteBorder,
  ArrowForward,
  ShoppingBag
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import {
  getWishlistDetailsApi,
  removeFromWishlistApi
} from '../api';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import DiamondLoader from './DiamondLoader';

const PRODUCT_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

interface WishlistProps {
  addToCart: (product: Product) => void;
}

const Wishlist: React.FC<WishlistProps> = ({ addToCart }) => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

const authToken = localStorage.getItem('authToken');
const isLoggedIn =
  !!authToken && authToken !== 'Guest';

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await getWishlistDetailsApi();
        if (res?.success && Array.isArray(res.data)) {
         const mapped = res.data.map((item: any) => {
  // 🔍 DEBUG (keep once, remove later)
  console.log('Wishlist item:', item);

  const price =
    item.price ??
    item.unit_price ??
    item.product_price ??
    item.final_price ??
    item.product?.unit_price ??
    item.product?.price ??
    0;

  return {
    id: Number(item.product_id || item.id),
    wishlistId: Number(item.wishlistId || item.id),
    name:
      item.name ||
      item.product_name ||
      item.product?.name ||
      'Product',
    price: Number(price), // ✅ FIXED
    image: item.thumbnail
      ? `${PRODUCT_IMAGE_BASE}${item.thumbnail}`
      : item.product?.thumbnail
        ? `${PRODUCT_IMAGE_BASE}${item.product.thumbnail}`
        : ''
  };
});


          setWishlist(mapped);
          
          // Update Global State/LocalStorage
          localStorage.setItem('wishlistCount', String(mapped.length));
          window.dispatchEvent(
            new CustomEvent('wishlistUpdated', {
              detail: { count: mapped.length }
            })
          );
        }
      } catch (error) {
        console.error("Error fetching wishlist", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);
  
useEffect(() => {
  if (!isLoggedIn) {
    setLoading(false);
    return;
  }

  const fetchWishlist = async () => {
    try {
      const res = await getWishlistDetailsApi();
      if (res?.success && Array.isArray(res.data)) {
        const mapped = res.data.map((item: any) => {
          const price =
            item.price ??
            item.unit_price ??
            item.product_price ??
            item.final_price ??
            item.product?.unit_price ??
            0;

          return {
            id: Number(item.product_id || item.id),
            wishlistId: Number(item.wishlistId || item.id),
            name:
              item.name ||
              item.product_name ||
              item.product?.name ||
              'Product',
            price: Number(price),
            image: item.thumbnail
              ? `${PRODUCT_IMAGE_BASE}${item.thumbnail}`
              : item.product?.thumbnail
              ? `${PRODUCT_IMAGE_BASE}${item.product.thumbnail}`
              : ''
          };
        });

        setWishlist(mapped);
        localStorage.setItem('wishlistCount', String(mapped.length));
        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { count: mapped.length }
          })
        );
      }
    } catch (err) {
      console.error('Wishlist fetch failed', err);
    } finally {
      setLoading(false);
    }
  };

  fetchWishlist();
}, [isLoggedIn]);


  // --- HANDLER: REMOVE ---
  const handleRemoveFromWishlist = async (product: Product) => {
    const res = await removeFromWishlistApi(product.wishlistId!);
    if (res?.success) {
      setWishlist(prev => {
        const updated = prev.filter(p => p.wishlistId !== product.wishlistId);
        localStorage.setItem('wishlistCount', String(updated.length));
        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { count: updated.length }
          })
        );
        return updated;
      });
      toast.success('Item removed from wishlist');
    }
  };

  // 🔐 NOT LOGGED IN → SHOW LOGIN FIRST
if (!isLoggedIn) {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Fade in={true}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            py: 8,
            px: 2,
            bgcolor: 'background.paper',
            borderRadius: 4,
            border: '1px dashed',
            borderColor: 'divider'
          }}
        >
          {/* Icon */}
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              bgcolor: (theme) => theme.palette.action.hover,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3
            }}
          >
            <FavoriteBorder sx={{ fontSize: 40, color: 'text.secondary' }} />
          </Box>

          <Typography variant="h5" fontWeight={600} gutterBottom>
            Login to view your wishlist
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            maxWidth={420}
            sx={{ mb: 4 }}
          >
            Please sign in to save your favourite items and access them anytime.
          </Typography>

          <Button
            variant="contained"
            size="large"
            startIcon={<ShoppingBag />}
            endIcon={<ArrowForward />}
            onClick={() => navigate('/login')}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 50,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Login
          </Button>
        </Box>
      </Fade>
    </Container>
  );
}


  // --- LOADING STATE ---
 if (loading) {
  return (
    <DiamondLoader
      belowHeader
      label="My Wishlist"
      text="Loading your saved items…"
    />
  );
}


  // --- EMPTY STATE (PROFESSIONAL DESIGN) ---
  if (!wishlist.length) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Fade in={true}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              py: 8,
              px: 2,
              bgcolor: 'background.paper',
              borderRadius: 4,
              border: '1px dashed',
              borderColor: 'divider'
            }}
          >
            {/* Icon Circle */}
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                bgcolor: (theme) => theme.palette.action.hover,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 3
              }}
            >
              <FavoriteBorder sx={{ fontSize: 40, color: 'text.secondary' }} />
            </Box>

            <Typography variant="h5" fontWeight={600} gutterBottom>
              Your wishlist is empty
            </Typography>
            
            <Typography variant="body1" color="text.secondary" maxWidth={400} sx={{ mb: 4 }}>
              Seems like you haven't found your favorite items yet. 
              Explore our collection and find something you love!
            </Typography>

            <Button
              variant="contained"
              size="large"
              startIcon={<ShoppingBag />}
              endIcon={<ArrowForward />}
              onClick={() => navigate('/')} // Adjust route as needed
              sx={{ 
                px: 4, 
                py: 1.5, 
                borderRadius: 50,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Start Shopping
            </Button>
          </Box>
        </Fade>
      </Container>
    );
  }

  // --- FILLED STATE ---
  return (
    <Container sx={{ py: 6 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'baseline', gap: 2 }}>
        <Typography variant="h4" fontWeight={700}>
          My Wishlist
        </Typography>
        <Typography variant="h6" color="text.secondary" fontWeight={500}>
          ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
        </Typography>
      </Box>

      {/* Grid */}
      <Grid container spacing={3}>
        {wishlist.map(product => (
          <Grid item xs={6} sm={6} md={4} lg={3} key={product.wishlistId}>
            <ProductCard
              product={product}
              addToCart={addToCart}
              onQuickView={() => {}}
              onRemoveWishlist={() => handleRemoveFromWishlist(product)}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Wishlist;