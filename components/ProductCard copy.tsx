import React, { useEffect, useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import {
  addToWishlistApi,
  checkProductIsInWishlistApi
} from '../api';
import { toast } from 'react-toastify';
import { Product } from '../types';

const DUMMY_IMAGE =
  "https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png";

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onRemoveWishlist?: () => void;
  onClick?: () => void; // Add this prop
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  addToCart,
  onQuickView,
  onRemoveWishlist,
  onClick // Destructure onClick
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(true);
  const [wishlistActionLoading, setWishlistActionLoading] = useState(false);

  const displayPrice =
    product?.price ??
    (product as any)?.final_price ??
    (product as any)?.selling_price ??
    0;

  /* ================= WISHLIST CHECK WITH ERROR HANDLING ================= */
  useEffect(() => {
    let mounted = true;

    const checkWishlist = async () => {
      // Already from wishlist page
      if (product?.wishlistId) {
        setIsWishlisted(true);
        setLoadingWishlist(false);
        return;
      }

      const token = localStorage.getItem('authToken');
      if (!token || token === 'Guest') {
        setLoadingWishlist(false);
        return;
      }

      try {
        const res = await checkProductIsInWishlistApi(product.id);
        
        if (!mounted) return;

        // Check if response exists and is valid
        if (res && res.data) {
          // If response is valid JSON
          if (res.data.success === true && res.data.isWishlisted === true) {
            setIsWishlisted(true);
          } else {
            setIsWishlisted(false);
          }
        } else {
          // If response is invalid, assume not wishlisted
          setIsWishlisted(false);
        }

      } catch (error: any) {
        console.error('Wishlist check error:', error);
        
        // Check if it's a JSON parsing error (HTML response)
        if (error.message && error.message.includes('Unexpected token')) {
          console.log('Received HTML response instead of JSON - user might not be logged in');
        }
        
        if (mounted) setIsWishlisted(false);
      } finally {
        if (mounted) setLoadingWishlist(false);
      }
    };

    checkWishlist();

    return () => {
      mounted = false;
    };
  }, [product.id, product.wishlistId]);

  /* ================= WISHLIST CLICK ================= */
  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (wishlistActionLoading) return;

    const token = localStorage.getItem('authToken');
    if (!token || token === 'Guest') {
      toast.error('Please login to add items to your wishlist');
      navigate('/login');
      return;
    }

    setWishlistActionLoading(true);

    try {
      // REMOVE
      if (isWishlisted && product.wishlistId && onRemoveWishlist) {
        await onRemoveWishlist();
        setIsWishlisted(false);

        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', { detail: { delta: -1 } })
        );
        return;
      }

      // ADD
      const res = await addToWishlistApi(product.id);
      
      if (res && res.data && res.data.success) {
        setIsWishlisted(true);
        toast.success('Added to wishlist ❤️');

        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', { detail: { delta: +1 } })
        );
      } else {
        toast.error(res?.data?.message || 'Failed to add to wishlist');
      }
    } catch (error) {
      console.error('Wishlist action error:', error);
      toast.error('Something went wrong');
    } finally {
      setWishlistActionLoading(false);
    }
  };

  /* ================= CARD CLICK HANDLER ================= */
  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/product/${product.id}`);
    }
  };

  /* ================= ADD TO CART HANDLER ================= */
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const token = localStorage.getItem("authToken");

    if (!token || token === "Guest") {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    addToCart(product);
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: (theme) => theme.shadows[8]
        }
      }}
      onClick={handleCardClick}
    >
      <Box sx={{ position: 'relative', pt: '125%' }}>
        <Box
          component="img"
          src={product.image || DUMMY_IMAGE}
          alt={product.name}
          onError={(e: any) => {
            e.target.onerror = null;
            e.target.src = DUMMY_IMAGE;
          }}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />

        {/* ❤️ Wishlist Button */}
        <IconButton
          size="small"
          sx={{ 
            position: 'absolute', 
            top: 8, 
            right: 8, 
            bgcolor: 'white',
            '&:hover': {
              bgcolor: 'white',
              transform: 'scale(1.1)'
            },
            transition: 'transform 0.2s ease'
          }}
          disabled={loadingWishlist || wishlistActionLoading}
          onClick={handleWishlistClick}
        >
          <Heart
            size={16}
            color={isWishlisted ? '#e53935' : '#000'}
            fill={isWishlisted ? '#e53935' : 'none'}
          />
        </IconButton>
      </Box>

      <CardContent>
        <Typography 
          fontWeight="bold"
          sx={{
            fontSize: { xs: '0.9rem', sm: '1rem' },
            mb: 1
          }}
        >
          {product.name}
        </Typography>

        <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
          <Typography color="primary.main" fontWeight="bold">
            ₹{Number(displayPrice).toLocaleString()} /-
          </Typography>

          <IconButton
            onClick={handleAddToCart}
            sx={{ 
              bgcolor: 'primary.main', 
              color: 'white',
              '&:hover': {
                bgcolor: 'primary.dark',
                transform: 'scale(1.05)'
              },
              transition: 'transform 0.2s ease'
            }}
            size="small"
          >
            <ArrowRight size={18} />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;