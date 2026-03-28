// CategoryProductCard.tsx
import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Heart, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  Chip,
  Stack,
  CircularProgress
} from '@mui/material';
import {
  addToWishlistApi,
  removeFromWishlistApi,
  getWishlistDetailsApi
} from '../api';
import { toast } from 'react-toastify';
import { Product } from '../types';

const DUMMY_IMAGE =
  "https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png";

interface CategoryProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onRemoveWishlist?: () => void;
  onClick?: () => void;
  discount?: number;
}

const CategoryProductCard: React.FC<CategoryProductCardProps> = ({
  product,
  addToCart,
  onQuickView,
  onRemoveWishlist,
  onClick,
  discount = 0
}) => {
  const navigate = useNavigate();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(true);
  const [wishlistActionLoading, setWishlistActionLoading] = useState(false);
  const [wishlistId, setWishlistId] = useState<number | null>(null);
  
  const wishlistCheckDone = useRef(false);

  const displayPrice = product?.price ?? 0;
  const discountedPrice = discount > 0 ? displayPrice * (1 - discount / 100) : displayPrice;

  /* ================= INITIAL WISHLIST CHECK ================= */
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!mounted) return;
      if (wishlistCheckDone.current) return;

      if (product?.wishlistId) {
        setIsWishlisted(true);
        setWishlistId(product.wishlistId);
        setLoadingWishlist(false);
        wishlistCheckDone.current = true;
        return;
      }

      await checkProductWishlistStatus(Number(product.id));
      wishlistCheckDone.current = true;
    };

    init();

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
    const previousState = isWishlisted;
    setIsWishlisted(!previousState);

    try {
      if (previousState) {
        if (!wishlistId) {
          const freshWishlistData = await getWishlistDetailsApi();
          if (freshWishlistData?.success && Array.isArray(freshWishlistData.data)) {
            const found = freshWishlistData.data.find(
              (item: any) => Number(item.product_id || item.id) === Number(product.id)
            );
            if (found) {
              const freshWishlistId = found.wishlistId || found.id;
              const res = await removeFromWishlistApi(freshWishlistId);
              if (res?.success) {
                toast.success('Removed from wishlist');
                setWishlistId(null);
                window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: { delta: -1 } }));
                if (onRemoveWishlist) await onRemoveWishlist();
                return;
              }
            }
          }
          throw new Error('Cannot remove item: wishlist ID not found');
        }

        const res = await removeFromWishlistApi(wishlistId);
        if (res?.success) {
          toast.success('Removed from wishlist');
          setWishlistId(null);
          window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: { delta: -1 } }));
          if (onRemoveWishlist) await onRemoveWishlist();
        } else {
          throw new Error(res?.message || 'Failed to remove from wishlist');
        }
      } else {
        const res = await addToWishlistApi(product.id);
        if (res?.data) {
          toast.success(res.data.message || 'Added to wishlist ❤️');
          window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: { delta: +1 } }));
          if (res.data.wishlist_id) {
            setWishlistId(res.data.wishlist_id);
            (product as any).wishlistId = res.data.wishlist_id;
          }
        } else {
          throw new Error('Invalid response');
        }
      }
    } catch (error) {
      console.error('Wishlist action error:', error);
      setIsWishlisted(previousState);
      toast.error(error instanceof Error ? error.message : 'Failed to update wishlist');
    } finally {
      setWishlistActionLoading(false);
    }
  };

  const checkProductWishlistStatus = async (productId: number) => {
    const token = localStorage.getItem('authToken') || 'Guest';
    if (!token || token === 'Guest') {
      setLoadingWishlist(false);
      return;
    }

    try {
      const res = await getWishlistDetailsApi();
      if (res?.success && Array.isArray(res.data)) {
        const found = res.data.find(
          (item: any) => Number(item.product_id || item.id) === Number(productId)
        );
        if (found) {
          setIsWishlisted(true);
          setWishlistId(found.wishlistId || found.id);
        } else {
          setIsWishlisted(false);
          setWishlistId(null);
        }
      }
    } catch (err) {
      console.error('Wishlist status error', err);
    } finally {
      setLoadingWishlist(false);
    }
  };

  /* ================= CARD CLICK ================= */
  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('svg') ||
      target.closest('[data-no-nav]') ||
      target.closest('.MuiIconButton-root') ||
      target.closest('.heart-button') ||
      (target.tagName === 'path' && target.closest('svg'))
    ) {
      e.stopPropagation();
      return;
    }

    if (onClick) {
      onClick();
    } else {
      navigate(`/product/${product.id}`);
    }
  };

  /* ================= ADD TO CART ================= */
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

export default CategoryProductCard;