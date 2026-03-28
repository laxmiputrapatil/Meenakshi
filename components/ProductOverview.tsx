import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Chip,
  Divider,
  Breadcrumbs,
  Link,
  Card,
  CardContent,
  Paper,
  Alert,
  Skeleton,
  useTheme,
  ButtonGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  IconButton,
  Tabs,
  Tab,
  TextField,
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  AddShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  ArrowBack,
  LocalShipping,
  Shield,
  Replay,
  ChevronRight,
  Home,
  Remove,
  Add,
  CheckCircle,
  PlayCircle
} from '@mui/icons-material';
import {
  addToWishlistApi,
  removeFromWishlistApi,
  getWishlistDetailsApi,
  addReviewApi,
  getProductReviewsApi,
  getProductsByCategoryApi,

} from '@/api';
import { toast } from 'react-toastify';
import DiamondLoader from '@/components/DiamondLoader';
import { motion, AnimatePresence } from 'framer-motion';
import { BASE_URL, getProductOverview, updateCartQtyApi } from '@/api';

/* ================= IMAGE BASE ================= */
const PRODUCT_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

const PRODUCT_IMAGE_BASE_1 =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/';

const VIDEO_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/product/video/';

const DUMMY_IMAGE =
  'https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png';

/* ================= TYPES ================= */
interface Product {
  id: number;
  name: string;
  slug: string;
  unit_price: number;
  discount: string;
  discount_type: string;
  tax: string;
  tax_type: string;
  current_stock: number;
  min_qty: number;
  minimum_order_qty: number;
  details: string;
  thumbnail: string;
  images: string;
  categoryName: string;
  subCategoryName: string;
  brandName: string;
  reviewCount: number;
  refundable: number;
  unit: string;
  category_id: string;
  categorySlug: string;
  video_url?: string;
  video_provider?: 'youtube' | 'vimeo' | string;
}

interface RelatedProduct {
  id: number;
  name: string;
  unit_price: number;
  discount: string;
  thumbnail: string;
  categoryName: string;
}

interface ProductOverviewProps {
  addToCart: (product: {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    qty: number;              // ✅ ADD THIS
  }) => void;
}


interface Review {
  id: number;
  customerName: string;
  rating: number;
  comment: string;
  created_at: string;
}



const ProductOverview: React.FC<ProductOverviewProps> = ({ addToCart }) => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const theme = useTheme();

  // State
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [wishlistMap, setWishlistMap] = useState<Record<number, boolean>>({});
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isVideoSelected, setIsVideoSelected] = useState(false);
  const [mobileZoomed, setMobileZoomed] = useState(false);


  // New State for Tabs
  const [tabValue, setTabValue] = useState(0);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [starts, setStarts] = useState<number | null>(null);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [wishlistId, setWishlistId] = useState<number | null>(null);
  const [shareOpen, setShareOpen] = useState(false);






  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  /* ================= FETCH PRODUCT ================= */
  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getProductOverview(Number(productId));
      const data = response?.data;

      console.log('PRODUCT OVERVIEW RESPONSE:', data);

      if (!data?.success || !Array.isArray(data?.data) || data.data.length === 0) {
        throw new Error('Product not found');
      }

      const prod = data.data[0];
      console.log('CATEGORY SLUG FROM API:', prod.categorySlug);
      console.log('FULL PRODUCT:', prod);

      setProduct(prod);

      // ❤️ Check wishlist
      checkProductWishlistStatus(prod.id);

      // 🔁 Related products
      if (prod.category_id) {
        fetchRelatedProducts(prod.category_id, prod.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleImageTap = () => {
    if (window.innerWidth < 900) {
      setMobileZoomed(prev => !prev);
    }
  };


  const mappedProductForCart = () => {
    if (!product) return null;

    return {
      id: product.id,
      name: product.name,
      price: discountedPrice(),
      image: product.thumbnail
        ? `${PRODUCT_IMAGE_BASE}${product.thumbnail}`
        : '',
      category: product.categoryName
    };
  };

  const mapRelatedToCart = (p: RelatedProduct) => ({
    id: p.id,
    name: p.name,
    price: p.unit_price,
    image: p.thumbnail
      ? `${PRODUCT_IMAGE_BASE}${p.thumbnail}`
      : '',
    category: p.categoryName
  });



  const fetchRelatedProducts = async (categoryId: string, currentProductId: number) => {
    try {
      const response = await getProductsByCategoryApi(categoryId);
      const data = response?.data;

      if (data?.success && Array.isArray(data?.data)) {
        const filtered = data.data
          .filter((p: any) => Number(p.id) !== currentProductId)
          .slice(0, 4);

        setRelatedProducts(filtered);
      } else {
        setRelatedProducts([]);
      }
    } catch (err) {
      console.error('Related products error:', err);
      setRelatedProducts([]);
    }
  };



  /* ================= HELPERS ================= */
  const parseImages = (images: string, thumbnail: string) => {
    const result: string[] = [];

    // 1️⃣ Thumbnail (always from thumbnail base)
    if (thumbnail) {
      result.push(`${PRODUCT_IMAGE_BASE}${thumbnail}`);
    }

    // 2️⃣ Parse images array
    try {
      const parsed = JSON.parse(images || '[]');

      if (Array.isArray(parsed)) {
        parsed.forEach((img: any) => {
          const imageName =
            typeof img === 'string'
              ? img
              : img?.image_name;

          if (!imageName) return;

          // 3️⃣ Decide base dynamically
          // const urlFromThumbBase = `${PRODUCT_IMAGE_BASE}${imageName}`;
          const urlFromMainBase = `${PRODUCT_IMAGE_BASE_1}${imageName}`;

          // 4️⃣ Push both safely (no duplicates)


          if (!result.includes(urlFromMainBase)) {
            result.push(urlFromMainBase);
          }
        });
      }
    } catch (err) {
      console.warn('Image parse failed:', err);
    }

    // 5️⃣ Fallback
    return result.length ? result : ['/placeholder.png'];
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomOrigin({ x, y });
  };



  const discountedPrice = () => {
    if (!product) return 0;
    const price = product.unit_price;
    const discount = Number(product.discount);
    return product.discount_type === 'percent'
      ? price - (price * discount) / 100
      : price;
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);

  const handleQuantityChange = async (change: number) => {
    if (!product) return;

    const newQty = quantity + change;

    if (newQty < 1 || newQty > product.current_stock) return;

    // 🔥 Optimistic UI update
    setQuantity(newQty);

    try {
      const res = await updateCartQtyApi(product.id, newQty);

      if (!res?.success) {
        throw new Error(res?.message || 'Qty update failed');
      }

      // 🔔 OPTIONAL: update cart count globally
      if (typeof res?.cartCount === 'number') {
        window.dispatchEvent(
          new CustomEvent('cartUpdated', {
            detail: { count: res.cartCount }
          })
        );
      }

    } catch (err) {
      console.error(err);
      toast.error('Unable to update quantity');

      // ⛔ rollback UI if API fails
      setQuantity(prev => prev - change);
    }
  };


  const handleShare = async () => {
    if (!product) return;

    const shareUrl = `${window.location.origin}/product/${product.id}`;

    const shareData = {
      title: product.name,
      text: `Check out this product: ${product.name}`,
      url: shareUrl
    };

    try {
      if (navigator.share) {
        // ✅ Mobile + supported browsers
        await navigator.share(shareData);
      } else {
        // 🖥 Desktop fallback
        await navigator.clipboard.writeText(shareUrl);
        alert('Product link copied to clipboard');
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const getShareUrl = () =>
    `${window.location.origin}/product/${product?.id}`;

  const getShareText = () =>
    `Check out this product on Meenakshi Jewels ✨\n${product?.name}`;

  const shareOnWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      `${getShareText()}\n${getShareUrl()}`
    )}`;
    window.open(url, '_blank');
  };

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      getShareUrl()
    )}`;
    window.open(url, '_blank');
  };

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      getShareText()
    )}&url=${encodeURIComponent(getShareUrl())}`;
    window.open(url, '_blank');
  };

  const copyShareLink = async () => {
    await navigator.clipboard.writeText(getShareUrl());
    toast.success('Link copied to clipboard');
    setShareOpen(false);
  };


  const handleRelatedAddToCart = (p: RelatedProduct, e: React.MouseEvent) => {
    e.stopPropagation();

    const cartProduct = mapRelatedToCart(p);
    addToCart(cartProduct);
  };
  const handleRelatedWishlist = async (
    p: RelatedProduct,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();

    const token = localStorage.getItem('authToken');
    if (!token || token === 'Guest') {
      toast.error('Please login to add items to wishlist');
      navigate('/login');
      return;
    }

    const isAlreadyWishlisted = wishlistMap[p.id];

    try {
      if (isAlreadyWishlisted) {
        await removeFromWishlistApi(p.id);

        setWishlistMap(prev => {
          const updated = { ...prev };
          delete updated[p.id];
          return updated;
        });

        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { delta: -1 }
          })
        );

        toast.success('Removed from wishlist');
      } else {
        await addToWishlistApi(p.id);

        setWishlistMap(prev => ({
          ...prev,
          [p.id]: true
        }));

        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { delta: +1 }
          })
        );

        toast.success('Added to wishlist');
      }

    } catch (err) {
      console.error(err);
      toast.error('Wishlist update failed');
    }
  };


  const handleSubmitReview = async () => {
    if (!starts || !reviewText.trim()) {
      toast.error('Please provide rating and review');
      return;
    }

    try {
      setSubmittingReview(true);

      const authToken = localStorage.getItem('authToken') || 'Guest'
      if (!authToken) {
        toast.error('Please login to submit review');
        navigate('/login');
        return;
      }

      const formData = new FormData();
      formData.append('programType', 'addReviewForProduct');
      formData.append('authToken', authToken);
      formData.append('review', reviewText);
      formData.append('starts', String(starts));
      formData.append('productId', String(product!.id));

      // ⚠️ backend requires order_id (you are already sending product id earlier)
      formData.append('order_id', String(product!.id));

      const res = await fetch(`${BASE_URL}/ecom/review`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (!result?.success) {
        toast.error(result?.message || 'Failed to submit review');
        return;
      }

      toast.success('Review added successfully');

      setReviewOpen(false);
      setReviewText('');
      setStarts(null);

      setReviews(prev => [
        {
          id: Date.now(),
          customerName: 'You',
          rating: starts!,
          comment: reviewText,
          created_at: new Date().toISOString(),
        },
        ...prev,
      ]);

      // 🔁 refresh reviews
      fetchProductReviews();
    } catch (err) {
      console.error('Add review error:', err);
      toast.error('Something went wrong');
    } finally {
      setSubmittingReview(false);
    }
  };


  const fetchProductReviews = async () => {
    if (!productId) return;

    try {
      setReviewsLoading(true);

      const authToken = localStorage.getItem('authToken') || 'Guest'

      const formData = new FormData();
      formData.append('programType', 'getReviewDetails');
      formData.append('authToken', authToken || '');
      formData.append('productId', String(productId));

      const res = await fetch(`${BASE_URL}/ecom/review`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (result?.success && Array.isArray(result.data)) {
        setReviews(result.data);
      } else {
        setReviews([]);
      }
    } catch (err) {
      console.error('Fetch reviews error:', err);
      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };


  const checkProductWishlistStatus = async (productId: number) => {
    const token = localStorage.getItem('authToken') || 'Guest'
    if (!token) return;

    try {
      const res = await getWishlistDetailsApi();

      if (res?.success && Array.isArray(res.data)) {
        const found = res.data.find(
          (item: any) =>
            Number(item.product_id || item.id) === Number(productId)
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
    }
  };

  const handleProductWishlistToggle = async () => {
    const token = localStorage.getItem('authToken');

    if (!token || token === 'Guest') {
      toast.error('Please login to use wishlist');
      navigate('/login');
      return;
    }

    try {
      if (isWishlisted && wishlistId) {
        // ❌ REMOVE
        const res = await removeFromWishlistApi(wishlistId);
        if (!res?.success) throw new Error();

        setIsWishlisted(false);
        setWishlistId(null);
        toast.success('Removed from wishlist');

        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { delta: -1 }
          })
        );

      } else {
        // ✅ ADD
        const res = await addToWishlistApi(product!.id);
        if (!res?.success) throw new Error();

        setIsWishlisted(true);
        toast.success('Added to wishlist');

        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { delta: +1 }
          })
        );
      }

    } catch (err) {
      console.error(err);
      toast.error('Wishlist update failed');
    }
  };


  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 3)); // max 3x
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 1)); // min 1x
  };

  const handleMouseLeave = () => {
    setZoomOrigin({ x: 50, y: 50 });
  };






  /* ================= INIT ================= */
  useEffect(() => {
    if (!productId) return;

    const load = async () => {
      await fetchProductDetails();
      await fetchProductReviews();
    };

    load();
  }, [productId]);

  useEffect(() => {
    setZoom(1);
  }, [selectedImage]);

  const getResolvedVideoUrl = (product: Product) => {
    if (!product.video_url) return null;

    // ✅ External video (YouTube / Vimeo / CDN)
    if (
      product.video_url.startsWith('http://') ||
      product.video_url.startsWith('https://')
    ) {
      return product.video_url;
    }

    // ✅ Local uploaded video (relative path from backend)
    return `${VIDEO_BASE}${product.video_url}`;
  };






  /* ================= LOADING / ERROR ================= */
  // if (loading) {
  //   return (
  //     <Box sx={{ bgcolor: 'grey.50', minHeight: '100vh', py: 4 }}>
  //       <Container maxWidth="lg">
  //         <Grid container spacing={4}>
  //           <Grid item xs={12} md={6}>
  //             <Skeleton variant="rectangular" height={500} sx={{ borderRadius: 2 }} />
  //           </Grid>
  //           <Grid item xs={12} md={6}>
  //             <Skeleton variant="text" height={60} width="80%" />
  //             <Skeleton variant="text" height={30} width="40%" />
  //             <Skeleton variant="rectangular" height={100} sx={{ mt: 4, borderRadius: 2 }} />
  //           </Grid>
  //         </Grid>
  //       </Container>
  //     </Box>
  //   );
  // }

  if (loading) {
    return (
      <DiamondLoader
        label="MEENAKSHI"
        text="Loading product details..."
        belowHeader
      />
    );
  }

  if (error || !product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Shield sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
        <Alert severity="error" sx={{ width: '100%', maxWidth: 500, mb: 3 }}>
          {error}
        </Alert>
        <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => navigate(-1)}>
          Return to Store
        </Button>
      </Container>
    );
  }

  const images = parseImages(product.images, product.thumbnail);
  const hasDiscount = Number(product.discount) > 0;
  const currentPrice = discountedPrice();

const specRows = [
  { label: 'Product Name', value: product.name || '-' },
  { label: 'Category', value: product.categoryName || '-' },
  { label: 'Sub Category', value: product.subCategoryName || '-' },
  { label: 'Certification', value: product.certification || '-' },
  { label: 'Product Code', value: product.code || '-' },
  { label: 'Carat Weight', value: product.carat_weight ? `${product.carat_weight} Ct` : '-' },
  { label: 'Ratti', value: product.ratti || '-' },
  { label: 'Treatment', value: product.treatment || '-' },
  { label: 'Unit', value: product.unit || '-' },
  { label: 'Tax', value: product.tax ? `${product.tax}% (${product.tax_type})` : '-' },
  // { label: 'Return Policy', value: product.refundable === 1 ? 'Refundable' : 'Non-Refundable' },
];

  /* ================= UI ================= */

  const specPairs = [];
  for (let i = 0; i < specRows.length; i += 2) {
    specPairs.push(specRows.slice(i, i + 2));
  }
  return (
    <Box sx={{ bgcolor: '#f9f9f9', minHeight: '100vh', pb: 8 , pt: 2}}>
      {/* Breadcrumbs */}
      <Box sx={{ py: 2, bgcolor: 'white', borderBottom: '1px solid #eee' }}>
        <Container maxWidth="lg">
          <Breadcrumbs separator={<ChevronRight fontSize="small" />}>
            <Link
              component="button"
              underline="hover"
              color="inherit"
              onClick={() => navigate('/')}
              sx={{ display: 'flex', alignItems: 'center' }}
            >
              <Home fontSize="small" sx={{ mr: 0.5 }} /> Home
            </Link>
            <Typography color="text.primary" fontWeight={500}>
              {product.name}
            </Typography>
          </Breadcrumbs>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Grid container spacing={4}>
          {/* ================= LEFT: IMAGES ================= */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 20 }}>

              {/* Main Image Viewer */}
              <Box
                sx={{
                  position: 'relative',
                  height: { xs: 350, md: 500 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  touchAction: 'none'   // 🔥 prevents scroll issues

                }}
              >
                {hasDiscount && (
                  <Chip
                    label={`${Number(product.discount)}% OFF`}
                    color="error"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      zIndex: 2,
                      fontWeight: 'bold'
                    }}
                  />
                )}

                <AnimatePresence mode="wait">
                  {isVideoSelected && product?.video_url ? (
                    <motion.div
                      key="video"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'black',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {product.video_provider === 'youtube' ? (
                        <iframe
                          src={getResolvedVideoUrl(product)!}
                          title="Product Video"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          controls
                          autoPlay
                          muted
                          playsInline
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain'
                          }}
                        >
                          <source src={getResolvedVideoUrl(product)!} type="video/mp4" />
                        </video>
                      )}
                    </motion.div>
                  ) : (


                    <motion.div
                      key={selectedImage}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Box
                        component="img"
                        src={images[selectedImage] || DUMMY_IMAGE}
                        alt={product.name}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        onError={(e: any) => {
                          e.target.onerror = null;
                          e.target.src = DUMMY_IMAGE;
                        }}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          borderRadius: 3,
                          userSelect: 'none',
                          transition: 'transform 0.25s ease',
                          transform: { md: `scale(${zoom})` },
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                          cursor: { md: 'zoom-in' },
                          '&:hover': {
                            transform: { md: 'scale(2)' },
                            cursor: { md: 'zoom-out' }
                          }
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

              </Box>

              {/* Thumbnails */}
              <Stack
                direction="row"
                spacing={2}
                mt={2}
                sx={{
                  overflowX: 'auto',
                  py: 1,
                  '&::-webkit-scrollbar': { height: 6 },
                  '&::-webkit-scrollbar-thumb': { bgcolor: '#ddd', borderRadius: 4 }
                }}
              >
                {images.map((img, i) => (
                  <Box
                    key={i}
                    onClick={() => {
                      setSelectedImage(i);
                      setIsVideoSelected(false);
                    }}

                    sx={{
                      width: 80,
                      height: 80,
                      flexShrink: 0,
                      borderRadius: 2,
                      border: i === selectedImage ? `2px solid ${theme.palette.primary.main}` : '1px solid transparent',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': { transform: 'translateY(-2px)' },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <img
                      src={img || DUMMY_IMAGE}
                      alt={`View ${i}`}
                      onError={(e: any) => {
                        e.target.onerror = null;
                        e.target.src = DUMMY_IMAGE;
                      }}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        borderRadius: 4
                      }}
                    />
                  </Box>
                ))}
                {product?.video_url && (
                  <Box
                    onClick={() => setIsVideoSelected(true)}
                    sx={{
                      width: 80,
                      height: 80,
                      flexShrink: 0,
                      borderRadius: 2,
                      border: isVideoSelected
                        ? `2px solid ${theme.palette.primary.main}`
                        : '1px solid #ddd',
                      cursor: 'pointer',
                      bgcolor: 'black',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}
                  >
                    <PlayCircle sx={{ color: 'white', fontSize: 40 }} />
                    <Typography
                      variant="caption"
                      sx={{
                        position: 'absolute',
                        bottom: 4,
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.6rem'
                      }}
                    >
                      VIDEO
                    </Typography>
                  </Box>
                )}


              </Stack>
            </Box>
          </Grid>

          {/* ================= RIGHT: INFO ================= */}
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
                {product.brandName}
              </Typography>

              <Typography variant="h4" fontWeight={700} sx={{ mt: 1, mb: 2 }}>
                {product.name}
              </Typography>

              <Stack direction="row" alignItems="center" spacing={2} mb={3}>
                <Chip
                  label={product.current_stock > 0 ? "In Stock" : "Out of Stock"}
                  color={product.current_stock > 0 ? "success" : "default"}
                  variant="outlined"
                  size="small"
                  icon={<CheckCircle />}
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ cursor: 'pointer' }}
                  onClick={() =>
                    navigate(
                      `/category/${product.categoryName
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, '-')}`
                    )
                  }

                >
                  | &nbsp; Category:{' '}
                  <Box component="span" sx={{ textDecoration: 'underline' }}>
                    {product.categoryName}
                  </Box>
                </Typography>

              </Stack>

              <Divider sx={{ mb: 3 }} />

              <Box sx={{ mb: 4 }}>
                <Stack direction="row" alignItems="baseline" spacing={2}>
                  <Typography variant="h3" color="primary.main" fontWeight={700}>
                    {formatPrice(currentPrice)} /-
                  </Typography>
                  {hasDiscount && (
                    <Typography
                      variant="h6"
                      color="text.secondary"
                      sx={{ textDecoration: 'line-through' }}
                    >
                      {formatPrice(product.unit_price)}
                    </Typography>
                  )}
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Includes all taxes
                </Typography>
              </Box>

              {/* Quantity & Actions */}
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={4}>
                  <ButtonGroup variant="outlined" fullWidth size="large">
                    <Button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      <Remove fontSize="small" />
                    </Button>

                    <Button
                      disableRipple
                      sx={{
                        cursor: 'default',
                        color: 'text.primary',
                        fontWeight: 'bold'
                      }}
                    >
                      {quantity}
                    </Button>

                    <Button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.current_stock}
                    >
                      <Add fontSize="small" />
                    </Button>
                  </ButtonGroup>

                </Grid>
                <Grid item xs={12} sm={8}>
                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    startIcon={<AddShoppingCart />}
                    disabled={product.current_stock === 0}
                    onClick={() => {
                      const token = localStorage.getItem("authToken");

                      if (!token || token === "Guest") {
                        toast.error("Please login to add items to cart");
                        navigate("/login");
                        return;
                      }

                      if (!product) return;

                      const cartProduct = mappedProductForCart();
                      if (!cartProduct) return;

                      addToCart({
                        ...cartProduct,
                        qty: quantity
                      });
                    }}
                  >
                    {product.current_stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </Button>

                </Grid>
              </Grid>

              <Stack direction="row" spacing={2} mt={3}>
                <Button
                  startIcon={isWishlisted ? <Favorite /> : <FavoriteBorder />}
                  color={isWishlisted ? 'error' : 'inherit'}
                  onClick={handleProductWishlistToggle}
                >
                  {isWishlisted ? 'Saved' : 'Add to Wishlist'}
                </Button>
                <Button
                  startIcon={<Share />}
                  color="inherit"
                  onClick={() => setShareOpen(true)}
                >
                  Share
                </Button>

              </Stack>

              {/* Trust Badges */}
              <Paper variant="outlined" sx={{ p: 2, mt: 4, borderRadius: 2, bgcolor: 'grey.50' }}>
                <Grid container spacing={2}>
                  <Grid item xs={4} sx={{ textAlign: 'center' }}>
                    <LocalShipping color="action" fontSize="large" />
                    <Typography variant="caption" display="block" mt={1}>Fast Delivery</Typography>
                  </Grid>
                  <Grid item xs={4} sx={{ textAlign: 'center' }}>
                    <Shield color="action" fontSize="large" />
                    <Typography variant="caption" display="block" mt={1}>Secure Payment</Typography>
                  </Grid>
                  <Grid item xs={4} sx={{ textAlign: 'center' }}>
                    <Replay color="action" fontSize="large" />
                    <Typography variant="caption" display="block" mt={1}>Easy Returns</Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </Grid>
        </Grid>

        {/* ================= FULL WIDTH: TABS (Description, Specs, Reviews) ================= */}
        <Paper elevation={0} sx={{ mt: 8, mb: 6, border: '1px solid #eee', borderRadius: 2, overflow: 'hidden' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white' }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="product details tabs"
              textColor="primary"
              indicatorColor="primary"
              variant="scrollable"
              scrollButtons="auto"
              sx={{ px: 2 }}
            >
              <Tab label="Product Description" sx={{ fontWeight: 600 }} />
              <Tab label="Specifications" sx={{ fontWeight: 600 }} />
              <Tab
                label={`Reviews (${reviews.length})`}
                sx={{ fontWeight: 600 }}
              />

            </Tabs>
            <Dialog open={reviewOpen} onClose={() => setReviewOpen(false)} fullWidth maxWidth="sm">
              <DialogTitle>Write a Review</DialogTitle>

              <DialogContent>
                <Stack spacing={3} mt={1}>
                  <Box>
                    <Typography fontWeight={600} mb={1}>
                      Rating
                    </Typography>
                    <Rating
                      value={starts}
                      onChange={(_, value) => setStarts(value)}
                      size="large"
                    />
                  </Box>

                  <TextField
                    label="Your Review"
                    multiline
                    rows={4}
                    fullWidth
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience with this product"
                  />
                </Stack>
              </DialogContent>

              <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={() => setReviewOpen(false)} color="inherit">
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={handleSubmitReview}
                  disabled={submittingReview}
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </Button>
              </DialogActions>
            </Dialog>

          </Box>

          {/* Tab Panel 0: Description */}
          {tabValue === 0 && (
            <Box sx={{ p: 4, bgcolor: 'white', minHeight: 200 }}>
              <Typography variant="h6" gutterBottom fontWeight={700}>
                About {product.name}
              </Typography>
              <Box
                sx={{
                  typography: 'body1',
                  color: 'text.secondary',
                  lineHeight: 1.8,
                  '& ul': { pl: 3, mb: 2 },
                  '& p': { mb: 2 },
                  '& img': { maxWidth: '100%', borderRadius: 2, my: 2 }
                }}
                dangerouslySetInnerHTML={{ __html: product.details }}
              />
            </Box>


          )}

          {/* Tab Panel 1: Specifications */}
         {tabValue === 1 && (
  <Box sx={{ p: 0, bgcolor: 'white' }}>
    <TableContainer>
      <Table>
        <TableBody>
          {(() => {
            // Collect all valid specs
            const validSpecs = specPairs
              .flat()
              .filter(spec => spec.value);
            
            // Create pairs for two-column layout
            const pairedSpecs = [];
            for (let i = 0; i < validSpecs.length; i += 2) {
              pairedSpecs.push({
                left: validSpecs[i],
                right: validSpecs[i + 1] || null
              });
            }
            
            if (pairedSpecs.length === 0) {
              return (
                <TableRow>
                  <TableCell colSpan={2} sx={{ textAlign: 'center', py: 4 }}>
                    <Typography color="text.secondary">
                      No specifications available
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            }
            
            return pairedSpecs.map((pair, rowIndex) => (
              <TableRow key={rowIndex}>
                {/* Left column */}
                <TableCell
                  sx={{
                    fontWeight: 600,
                    color: '#103178',
                    width: '20%',
                    py: 2,
                    borderBottom: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  {pair.left.label}
                </TableCell>
                <TableCell
                  sx={{
                    width: '30%',
                    py: 2,
                    borderBottom: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  {pair.left.value}
                </TableCell>
                
                {/* Right column - only if exists */}
                {pair.right ? (
                  <>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        color: '#103178',
                        width: '20%',
                        py: 2,
                        borderBottom: '1px solid',
                        borderColor: 'divider'
                      }}
                    >
                      {pair.right.label}
                    </TableCell>
                    <TableCell
                      sx={{
                        width: '30%',
                        py: 2,
                        borderBottom: '1px solid',
                        borderColor: 'divider'
                      }}
                    >
                      {pair.right.value}
                    </TableCell>
                  </>
                ) : (
                  // Empty cells to maintain table structure
                  <>
                    <TableCell sx={{ width: '20%', borderBottom: 'none' }} />
                    <TableCell sx={{ width: '30%', borderBottom: 'none' }} />
                  </>
                )}
              </TableRow>
            ));
          })()}
        </TableBody>
      </Table>
    </TableContainer>
  </Box>
)}

          {/* Tab Panel 2: Reviews */}
          {tabValue === 2 && (
            <Box sx={{ p: 4, bgcolor: 'white' }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>
                    Customer Reviews
                  </Typography>

                  <Button variant="outlined" onClick={() => setReviewOpen(true)}>
                    Write a Review
                  </Button>
                </Stack>

                {reviewsLoading && <Typography>Loading reviews...</Typography>}

                {!reviewsLoading && reviews.length === 0 && (
                  <Typography color="text.secondary">
                    No reviews yet. Be the first to review this product!
                  </Typography>
                )}

                {reviews.map((r) => (
                  <Paper key={r.id} variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography fontWeight={600}>
                          {r.customerName || 'Anonymous'}
                        </Typography>

                        <Rating value={r.rating} readOnly size="small" />
                      </Stack>

                      <Typography variant="body2" color="text.secondary">
                        {new Date(r.created_at).toLocaleDateString()}
                      </Typography>

                      <Typography>
                        {r.comment}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}

              </Stack>
            </Box>
          )}


        </Paper>

        {/* ================= RELATED PRODUCTS ================= */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mt: 4, mb: 4 }}>
            <Stack direction="row" alignItems="center" mb={3}>
              <Typography variant="h5" fontWeight={700}>
                Similar Products
              </Typography>
              <Box flexGrow={1} />

            </Stack>

            <Grid container spacing={3}>
              {relatedProducts.map(p => (
                <Grid item xs={6} md={3} key={p.id}>
                  <Card
                    component={motion.div}
                    whileHover={{ y: -8 }}
                    sx={{
                      cursor: 'pointer',
                      borderRadius: 3,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                      transition: 'box-shadow 0.3s',
                      '&:hover': { boxShadow: '0 12px 24px rgba(0,0,0,0.1)' }
                    }}
                    onClick={() => navigate(`/product/${p.id}`)}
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
                      {/* ❤️ Wishlist */}
                      <IconButton
                        size="small"
                        onClick={(e) => handleRelatedWishlist(p, e)}
                        sx={{ position: 'absolute', top: 8, right: 8, zIndex: 2 }}
                      >
                        {wishlistMap[p.id] ? (
                          <Favorite color="error" fontSize="small" />
                        ) : (
                          <FavoriteBorder fontSize="small" />
                        )}
                      </IconButton>

                      {/* Discount */}
                      {Number(p.discount) > 0 && (
                        <Chip
                          size="small"
                          color="error"
                          label={`-${Number(p.discount)}%`}
                          sx={{ position: 'absolute', top: 8, left: 8 }}
                        />
                      )}

                      <img
                        src={p.thumbnail ? `${PRODUCT_IMAGE_BASE}${p.thumbnail}` : DUMMY_IMAGE}
                        alt={p.name}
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
                      <Typography variant="body2" color="text.secondary">
                        {p.categoryName}
                      </Typography>

                      <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        noWrap
                        title={p.name}
                        gutterBottom
                      >
                        {p.name}
                      </Typography>

                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography color="primary" fontWeight={700}>
                          {formatPrice(p.unit_price)}
                        </Typography>

                        <IconButton
                          color="primary"
                          onClick={(e) => handleRelatedAddToCart(p, e)}
                        >
                          <AddShoppingCart />
                        </IconButton>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
      <Dialog open={shareOpen} onClose={() => setShareOpen(false)}>
        <DialogTitle>Share this product</DialogTitle>

        <DialogContent>
          <Stack spacing={2} mt={1}>
            <Button fullWidth variant="outlined" onClick={shareOnWhatsApp}>
              📱 Share on WhatsApp
            </Button>

            <Button fullWidth variant="outlined" onClick={shareOnFacebook}>
              📘 Share on Facebook
            </Button>

            <Button fullWidth variant="outlined" onClick={shareOnTwitter}>
              🐦 Share on Twitter (X)
            </Button>

            <Divider />

            <Button fullWidth variant="contained" onClick={copyShareLink}>
              🔗 Copy Link
            </Button>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setShareOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default ProductOverview;