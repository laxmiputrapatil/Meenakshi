import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton
} from '@mui/material';
import { toast } from 'react-toastify';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { Product } from '../types';
import { addToCartApi, getProductDetails } from '../api';


/* ================= PRODUCT IMAGE BASE ================= */
const PRODUCT_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';
  const DUMMY_IMAGE =
    "https://png.pngtree.com/png-vector/20221125/ourmid/pngtree-no-image-available-icon-flatvector-illustration-blank-avatar-modern-vector-png-image_40962406.jpg";


interface ApiProduct {
  id: number;
  name: string;
  slug: string;
  unit_price: number;
  thumbnail: string;
  images: string;
  categoryName: string;
}

interface ProductListProps {
  addToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  addToCart,
  onQuickView
}) => {

  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');

  /* 🔥 QUICK VIEW STATE */
  const [quickViewProduct, setQuickViewProduct] =
    useState<{ id: number } | null>(null);
  const [openQuickView, setOpenQuickView] = useState(false);

  const gemstoneScrollRef = useRef<HTMLDivElement>(null);
  const rudrakshaScrollRef = useRef<HTMLDivElement>(null);

  /* ================= FETCH PRODUCTS ================= */
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await getProductDetails();
      const data = response?.data;

      console.log('PRODUCT RESPONSE:', data);

      if (!data?.success || !Array.isArray(data?.data)) {
      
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
              : DUMMY_IMAGE;

        return {
          id: item.id,
          name: item.name,
          slug: item.slug,
          price: item.unit_price,
          category: item.categoryName, // Gemstones / Rudraksha / Mala / Bracelets
          image
        };
      });

      setProducts(mapped);
    } catch (err) {
      console.error('PRODUCT FETCH ERROR:', err);
      toast.error('Something went wrong while loading products');
    }
  };

  fetchProducts();
}, []);


  /* ================= ADD TO CART ================= */
  // const handleAddToCart = async (product: Product) => {
  //    try {
  //      const token = localStorage.getItem('authToken') || 'Guest'

  //      if (!token) {
  //        toast.error('Please login to add items to cart');
  //        return;
  //      }

  //      console.log('🛒 Adding to cart:', product.id);

  //      const res = await addToCartApi(Number(product.id), 1);

  //      console.log('🛒 Add cart response:', res);

  //      if (res?.success) {
  //        toast.success('Item added to cart 🛒');

  //      } else {
  //        toast.error(res?.message || 'Failed to add item');
  //      }
  //    } catch (err) {
  //      console.error('❌ Add to cart failed:', err);
  //      toast.error('Something went wrong');
  //    }
  //  };

  /* ================= QUICK VIEW ================= */
  const handleQuickView = (product: Product) => {
    setQuickViewProduct({ id: Number(product.id) });
    setOpenQuickView(true);
  };

  /* ================= FILTERING ================= */
  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter(p => p.category === activeFilter);

  const gemstoneProducts = products.filter(p => p.category === 'Gemstones');
  const rudrakshaProducts = products.filter(p => p.category === 'Rudraksha');

  /* ================= SCROLL ================= */
  const scrollLeft = (ref: React.RefObject<HTMLDivElement>) =>
    ref.current?.scrollBy({ left: -300, behavior: 'smooth' });

  const scrollRight = (ref: React.RefObject<HTMLDivElement>) =>
    ref.current?.scrollBy({ left: 300, behavior: 'smooth' });

  if (!products.length) return null;

  return (
    <>
      <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
        {/* ================= NEW ARRIVALS ================= */}
        <Container maxWidth="lg" sx={{ mb: 10 }}>
          <Typography variant="h3" mb={4}>
            New Arrivals
          </Typography>

          <Grid container spacing={3}>
            {filteredProducts.slice(0, 8).map(product => (
              <Grid item xs={6} md={3} key={product.id}>
                <ProductCard
                  product={product}
                  addToCart={addToCart}
                  onQuickView={handleQuickView}
                />

              </Grid>
            ))}
          </Grid>
        </Container>

        {/* ================= GEMSTONES ================= */}
        {gemstoneProducts.length > 0 && (
          <Container maxWidth="lg" sx={{ mb: 10 }}>
            <Typography variant="h3" mb={4}>
              Exquisite Gemstones
            </Typography>

            <Box sx={{ position: 'relative' }}>
              <IconButton
                onClick={() => scrollLeft(gemstoneScrollRef)}
                sx={{
                  position: 'absolute',
                  left: -20,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 1,
                  bgcolor: 'white',
                  boxShadow: 3
                }}
              >
                <ChevronLeft />
              </IconButton>

              <Box
                ref={gemstoneScrollRef}
                sx={{
                  display: 'flex',
                  gap: 3,
                  overflowX: 'auto',
                  py: 2,
                  scrollbarWidth: 'none',
                  '&::-webkit-scrollbar': { display: 'none' }
                }}
              >
                {gemstoneProducts.map(product => (
                  <Box
                    key={product.id}
                    sx={{ minWidth: 260, maxWidth: 260, flexShrink: 0 }}
                  >
                    <ProductCard
                  product={product}
                  addToCart={addToCart}
                  onQuickView={handleQuickView}
                />
                  </Box>
                ))}
              </Box>

              <IconButton
                onClick={() => scrollRight(gemstoneScrollRef)}
                sx={{
                  position: 'absolute',
                  right: -20,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 1,
                  bgcolor: 'white',
                  boxShadow: 3
                }}
              >
                <ChevronRight />
              </IconButton>
            </Box>
          </Container>
        )}

        {/* ================= RUDRAKSHA ================= */}
        {rudrakshaProducts.length > 0 && (
          <Container maxWidth="lg">
            <Typography variant="h3" mb={4}>
              Sacred Rudraksha
            </Typography>

            <Box sx={{ position: 'relative' }}>
              <IconButton
                onClick={() => scrollLeft(rudrakshaScrollRef)}
                sx={{
                  position: 'absolute',
                  left: -20,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 1,
                  bgcolor: 'white',
                  boxShadow: 3
                }}
              >
                <ChevronLeft />
              </IconButton>

              <Box
                ref={rudrakshaScrollRef}
                sx={{
                  display: 'flex',
                  gap: 3,
                  overflowX: 'auto',
                  py: 2,
                  scrollbarWidth: 'none',
                  '&::-webkit-scrollbar': { display: 'none' }
                }}
              >
                {rudrakshaProducts.map(product => (
                  <Box
                    key={product.id}
                    sx={{ minWidth: 260, maxWidth: 260, flexShrink: 0 }}
                  >
                     <ProductCard
                  product={product}
                  addToCart={addToCart}
                  onQuickView={handleQuickView}
                />
                  </Box>
                ))}
              </Box>

              <IconButton
                onClick={() => scrollRight(rudrakshaScrollRef)}
                sx={{
                  position: 'absolute',
                  right: -20,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 1,
                  bgcolor: 'white',
                  boxShadow: 3
                }}
              >
                <ChevronRight />
              </IconButton>
            </Box>
          </Container>
        )}
      </Box>

      {/* ================= QUICK VIEW MODAL ================= */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={openQuickView}
        onClose={() => setOpenQuickView(false)}
        addToCart={addToCart} cartItems={[]} wishlistItems={[]}      />
    </>
  );
};

export default ProductList;
