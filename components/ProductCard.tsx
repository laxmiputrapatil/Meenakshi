import React, { useEffect, useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  useMediaQuery,
  useTheme,
  Chip,
  Stack
} from '@mui/material';
import {
  addToWishlistApi,
  checkProductIsInWishlistApi,
  getWishlistDetailsApi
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
  onClick?: () => void;
  discount?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  addToCart,
  onQuickView,
  onRemoveWishlist,
  onClick,
  discount = 0
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(true);
  const [wishlistActionLoading, setWishlistActionLoading] = useState(false);
  const [wishlistId, setWishlistId] = useState<number | null>(null);

  const displayPrice =
    product?.price ??
    (product as any)?.final_price ??
    (product as any)?.selling_price ??
    0;

  const discountedPrice =
    discount > 0 ? displayPrice * (1 - discount / 100) : displayPrice;

  /* ================= INITIAL WISHLIST CHECK ================= */
useEffect(() => {
  let mounted = true;

  const init = async () => {
    if (!mounted) return;

    if (product?.wishlistId) {
      setIsWishlisted(true);
      setWishlistId(product.wishlistId);
      setLoadingWishlist(false);
      return;
    }

    const token = localStorage.getItem('authToken');
    if (!token || token === 'Guest') {
      setLoadingWishlist(false);
      return;
    }

    // 🔥 Ensure numeric ID is passed
    await checkProductWishlistStatus(Number(product.id));
  };

  init();

  return () => { mounted = false; };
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

  // 🔥 OPTIMISTIC UI UPDATE
  const previousState = isWishlisted;
  setIsWishlisted(!previousState);

  try {
    // 🔴 REMOVE CASE
    if (previousState) {
      if (onRemoveWishlist) {
        await onRemoveWishlist();
      }

      // ✅ Explicitly set to false after removal
      setIsWishlisted(false);
      setWishlistId(null);

      toast.success('Removed from wishlist');

      window.dispatchEvent(
        new CustomEvent('wishlistUpdated', { detail: { delta: -1 } })
      );

      return;
    }

    // 🟢 ADD CASE
    const res = await addToWishlistApi(product.id);

    if (res?.data) {
      // ✅ Explicitly set to true after addition
      setIsWishlisted(true);

      toast.success(res.data.message || 'Added to wishlist ❤️');

      window.dispatchEvent(
        new CustomEvent('wishlistUpdated', { detail: { delta: +1 } })
      );

      if (res.data.wishlist_id) {
        setWishlistId(res.data.wishlist_id); // ✅ use state, not mutating product
      }

    } else {
      throw new Error('Invalid response');
    }

  } catch (error) {
    console.error('Wishlist action error:', error);

    // 🔥 ROLLBACK UI IF FAILED
    setIsWishlisted(previousState);

    toast.error('Failed to update wishlist');
  } finally {
    setWishlistActionLoading(false);
  }
};

const checkProductWishlistStatus = async (productId: number) => {
  const token = localStorage.getItem('authToken');
  if (!token || token === 'Guest') {
    setLoadingWishlist(false);
    return;
  }

  try {
    const res = await getWishlistDetailsApi();

    if (res?.success && Array.isArray(res.data)) {
      // 🔥 Always use product_id first — never fall back to wishlist row id
      const found = res.data.find(
        (item: any) => Number(item.product_id) === Number(productId)
      );

      if (found) {
        setIsWishlisted(true);
        // 🔥 Use the wishlist record's own ID for removal, not product_id
        const wId = found.wishlistId ?? found.id;
        setWishlistId(Number(wId));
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

    // ❌ Ignore clicks from buttons/icons
    if (
      target.closest('button') ||   // IconButton
      target.closest('svg') ||      // Heart icon
      target.closest('[data-no-nav]') // custom safe zone
    ) {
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
      component="div"
      sx={{
        cursor: 'pointer',
        borderRadius: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.3s, transform 0.2s ease-in-out',
        '&:hover': {
          boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
          transform: 'translateY(-8px)'
        }
      }}
      onClick={handleCardClick}
    >
      <Box
        sx={{
          p: 2,
          bgcolor: 'white',
          position: 'relative',
          height: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* ❤️ Wishlist Button */}
        <IconButton
          data-no-nav   // 🔥 THIS IS KEY
          size="small"
          disabled={loadingWishlist || wishlistActionLoading}
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            handleWishlistClick(e);
          }}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 2,
            bgcolor: 'white'
          }}
        >
          <Heart
            size={18}
            color={isWishlisted ? "#e53935" : "#000"}
            fill={isWishlisted ? "#e53935" : "none"}
          />
        </IconButton>

        {/* Discount */}
        {discount > 0 && (
          <Chip
            size="small"
            color="error"
            label={`-${discount}%`}
            sx={{ position: 'absolute', top: 8, left: 8 }}
          />
        )}

        <img
          src={product.image || DUMMY_IMAGE}
          alt={product.name}
          onError={(e: any) => {
            e.target.onerror = null;
            e.target.src = DUMMY_IMAGE;
          }}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {product.category || 'Category'}
        </Typography>

        <Typography
          variant="subtitle1"
          fontWeight={600}
          noWrap
          title={product.name}

          gutterBottom
        >
          {product.name}
        </Typography>

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            {discount > 0 ? (
              <>
                <Typography color="primary" fontWeight={700}>
                  ₹{Math.round(discountedPrice).toLocaleString()}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ textDecoration: 'line-through' }}
                >
                  ₹{displayPrice.toLocaleString()}
                </Typography>
              </>
            ) : (
              <Typography color="primary" fontWeight={700}>
                ₹{displayPrice.toLocaleString()}
              </Typography>
            )}
          </Box>

          <IconButton onClick={handleAddToCart} size="small">
            <ShoppingCart size={20} />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ProductCard;