import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  Grid,
  Typography,
  Box,
  Button,
  IconButton,
  Stack
} from '@mui/material';
import { X, ArrowRight, Heart } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { getProductOverview } from '../api';

interface QuickViewModalProps {
  product: { id: number } | null;
  isOpen: boolean;
  onClose: () => void;
  addToCart: (product: any) => void;
  cartItems: { productId: number }[];
  wishlistItems: { productId: number }[]; // ❤️ NEW
}

const IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  addToCart,
  cartItems,
  wishlistItems
}) => {
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState<any>(null);

  useEffect(() => {
    if (!product?.id || !isOpen) return;

    const fetchOverview = async () => {
      setLoading(true);
      try {
        const res = await getProductOverview(product.id);
        if (res?.success && Array.isArray(res.data)) {
          setProductData(res.data[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, [product?.id, isOpen]);

  if (!isOpen) return null;

  const images = productData?.images
    ? JSON.parse(productData.images)
    : [];

  const mainImage =
    productData?.thumbnail
      ? `${IMAGE_BASE}${productData.thumbnail}`
      : images[0]?.image_name
      ? `${IMAGE_BASE}${images[0].image_name}`
      : '';

  const isInCart =
    productData &&
    cartItems.some(
      item => Number(item.productId) === Number(productData.id)
    );

  const isInWishlist =
    productData &&
    wishlistItems.some(
      item => Number(item.productId) === Number(productData.id)
    );

  const showRedHeart = isInCart || isInWishlist;

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="md" fullWidth>
      <Box sx={{ position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <X size={20} />
        </IconButton>

        {loading || !productData ? (
          <Box p={6} textAlign="center">
            <Typography>Loading product...</Typography>
          </Box>
        ) : (
          <Grid container>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src={mainImage}
                alt={productData.name}
                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <DialogContent>
                <Typography variant="h4">{productData.name}</Typography>

                <Typography variant="h5" color="primary" mb={2}>
                  ₹{Number(productData.unit_price).toLocaleString()}
                </Typography>

                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    fullWidth
                    disabled={isInCart}
                    onClick={() => {
                      addToCart({
                        id: productData.id,
                        name: productData.name,
                        price: productData.unit_price,
                        image: mainImage
                      });
                      onClose();
                    }}
                  >
                    {isInCart ? 'Already in Cart' : 'Add to Cart'}
                  </Button>

                  <IconButton
                    sx={{
                      border: 1,
                      borderColor: showRedHeart ? 'error.main' : 'divider',
                      borderRadius: 2
                    }}
                  >
                    <Heart
                      size={20}
                      color={showRedHeart ? '#e53935' : '#000'}
                      fill={showRedHeart ? '#e53935' : 'none'}
                    />
                  </IconButton>
                </Stack>

                <Button
                  component={RouterLink}
                  to={`/product/${productData.id}`}
                  onClick={onClose}
                  endIcon={<ArrowRight size={16} />}
                  fullWidth
                >
                  View Full Details
                </Button>
              </DialogContent>
            </Grid>
          </Grid>
        )}
      </Box>
    </Dialog>
  );
};

export default QuickViewModal;
