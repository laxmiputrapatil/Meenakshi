import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Button
} from '@mui/material';
import { toast } from 'react-toastify';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { Product } from '../types';
import { addToCartApi, getProductDetails2 } from '../api';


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

  // State for manual sliding (drag/swipe)
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Refs for scroll containers
  const newArrivalsScrollRef = useRef<HTMLDivElement>(null);
  const categoryScrollRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const productsByCategory = products.reduce<Record<string, Product[]>>(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    },
    {}
  );

  // Manual sliding handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setStartX(e.pageX - (e.currentTarget as HTMLDivElement).offsetLeft);
    setScrollLeft((e.currentTarget as HTMLDivElement).scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (e.currentTarget as HTMLDivElement).offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    (e.currentTarget as HTMLDivElement).scrollLeft = scrollLeft - walk;
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (e.currentTarget as HTMLDivElement).offsetLeft);
    setScrollLeft((e.currentTarget as HTMLDivElement).scrollLeft);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.touches[0].pageX - (e.currentTarget as HTMLDivElement).offsetLeft;
    const walk = (x - startX) * 1.5;
    (e.currentTarget as HTMLDivElement).scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

const CategorySection: React.FC<{
  title: string;
  products: Product[];
  addToCart: any;
  onQuickView: any;
}> = ({ title, products, addToCart, onQuickView }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // ✅ OWN local drag state — not shared with parent
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);

  const scrollLeft = () =>
    scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' });

  const scrollRight = () =>
    scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' });

  // ✅ Own drag handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setStartX(e.pageX - (e.currentTarget as HTMLDivElement).offsetLeft);
    setScrollLeftPos((e.currentTarget as HTMLDivElement).scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (e.currentTarget as HTMLDivElement).offsetLeft;
    const walk = (x - startX) * 1.5;
    (e.currentTarget as HTMLDivElement).scrollLeft = scrollLeftPos - walk;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (e.currentTarget as HTMLDivElement).offsetLeft);
    setScrollLeftPos((e.currentTarget as HTMLDivElement).scrollLeft);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - (e.currentTarget as HTMLDivElement).offsetLeft;
    const walk = (x - startX) * 1.5;
    (e.currentTarget as HTMLDivElement).scrollLeft = scrollLeftPos - walk;
  };

  const handleTouchEnd = () => setIsDragging(false);

  if (!products.length) return null;

  const categorySlug = title.toLowerCase().replace(/\s+/g, '-');

  return (
    <Container maxWidth="lg" sx={{ mb: 10 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2rem' } }}>
          {title}
        </Typography>
        <Button
          variant="outlined"
          onClick={() => navigate(`/category/${categorySlug}`)}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          View All
        </Button>
      </Box>

      <Box sx={{ position: 'relative' }}>
        <IconButton
          onClick={scrollLeft}
          sx={{
            display: { xs: 'none', md: 'flex' },
            position: 'absolute', left: -20, top: '50%',
            transform: 'translateY(-50%)', zIndex: 1,
            bgcolor: 'white', boxShadow: 3,
            '&:hover': { bgcolor: 'white' }
          }}
        >
          <ChevronLeft />
        </IconButton>

        <Box
          ref={scrollRef}
          sx={{
            display: 'flex', gap: 3, overflowX: 'auto', py: 2,
            scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none'
          }}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {products.map(product => (
            <Box key={product.id} sx={{ minWidth: 260, maxWidth: 260, flexShrink: 0 }}>
              <ProductCard
                product={product}
                addToCart={addToCart}
                onQuickView={onQuickView}
              />
            </Box>
          ))}
        </Box>

        <IconButton
          onClick={scrollRight}
          sx={{
            display: { xs: 'none', md: 'flex' },
            position: 'absolute', right: -20, top: '50%',
            transform: 'translateY(-50%)', zIndex: 1,
            bgcolor: 'white', boxShadow: 3,
            '&:hover': { bgcolor: 'white' }
          }}
        >
          <ChevronRight />
        </IconButton>
      </Box>
    </Container>
  );
};

  /* ================= FETCH PRODUCTS ================= */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProductDetails2();
        const data = response?.data;

        if (!data?.success || !Array.isArray(data?.data)) {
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
                : DUMMY_IMAGE;

          return {
            id: item.id,
            name: item.name,
            slug: item.slug,
            price: item.unit_price,
            category: item.categoryName,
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

  /* ================= SCROLL FUNCTIONS ================= */
  const scrollLeftNewArrivals = () =>
    newArrivalsScrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' });

  const scrollRightNewArrivals = () =>
    newArrivalsScrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' });

  if (!products.length) return null;

  return (
    <>
      <Box component="section">
        {/* ================= NEW ARRIVALS (Horizontal Scroll with Manual Sliding) ================= */}
        <Container maxWidth="lg" sx={{ mb: 10 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 4
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '2rem', md: '2rem' }
              }}
            >
              New Arrivals
            </Typography>

            <Button
              variant="outlined"
              onClick={() => navigate('/products')}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              View All
            </Button>
          </Box>

          <Box sx={{ position: 'relative' }}>
            {/* Left Navigation Button */}
            <IconButton
              onClick={scrollLeftNewArrivals}
              sx={{
                display: { xs: 'none', md: 'flex' },
                position: 'absolute',
                left: -20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 1,
                bgcolor: 'white',
                boxShadow: 3,
                '&:hover': { bgcolor: 'white' }
              }}
            >
              <ChevronLeft />
            </IconButton>

            {/* Horizontal Scroll Container with Manual Sliding */}
            <Box
              ref={newArrivalsScrollRef}
              sx={{
                display: 'flex',
                gap: 3,
                overflowX: 'auto',
                py: 2,
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
                cursor: isDragging ? 'grabbing' : 'grab',
                userSelect: 'none'
              }}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {filteredProducts.slice(0, 8).map(product => (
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

            {/* Right Navigation Button */}
            <IconButton
              onClick={scrollRightNewArrivals}
              sx={{
                display: { xs: 'none', md: 'flex' },
                position: 'absolute',
                right: -20,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 1,
                bgcolor: 'white',
                boxShadow: 3,
                '&:hover': { bgcolor: 'white' }
              }}
            >
              <ChevronRight />
            </IconButton>
          </Box>
        </Container>

        {Object.entries(productsByCategory).map(([categoryName, categoryProducts]) => (
          <CategorySection
            key={categoryName}
            title={categoryName}
            products={categoryProducts}
            addToCart={addToCart}
            onQuickView={handleQuickView}
          />
        ))}
      </Box>

      {/* ================= QUICK VIEW MODAL ================= */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={openQuickView}
        onClose={() => setOpenQuickView(false)}
        addToCart={addToCart}
        cartItems={[]}
        wishlistItems={[]}
      />
    </>
  );
};

export default ProductList;
