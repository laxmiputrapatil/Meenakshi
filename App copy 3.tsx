import React, { useState, useEffect, ReactNode, Key } from 'react';
import { Routes, Route, Link as RouterLink, useParams, useSearchParams, useNavigate, useLocation, BrowserRouter } from 'react-router-dom';
import {
  ThemeProvider, createTheme, CssBaseline, Box, Container, Grid, Typography,
  Button, IconButton, Breadcrumbs, Link, Select, MenuItem, Stack, Chip,
  Table, TableBody, TableCell, TableContainer, TableRow, Paper, Card,
  CardContent, TextField, Divider, Avatar, Badge, Rating,
  FormControlLabel,
  Radio,
  RadioGroup,
  AccordionSummary,
  Accordion,
  AccordionDetails,
  Checkbox
} from '@mui/material';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getCartDetailsApi, addToCartApi, removeFromCartApi, updateCartQtyApi, BASE_URL, getCategoryDetails, getProductDetails, getSubAndSubSubCategory } from './api';
import Header from './components/Header';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductList from './components/ProductList';
import Features from './components/Features';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductCard from './components/ProductCard';
import VideoBanner from './components/VideoBanner';
import ReelsSection from './components/ReelsSection';
import QuickViewModal from './components/QuickViewModal';
import TrustBanner from './components/TrustBanner';
import DiamondLoader from '@/components/DiamondLoader';
import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './data';
import {
  ArrowRight, ShieldCheck, Truck, RotateCcw, Heart, Gem, Ruler,
  ChevronDown, Award, Globe, Sparkles, CreditCard, RefreshCw, Check, Trash2, Minus, Plus, Mail, Phone, MapPin
} from 'lucide-react';
import AboutUs from './components/Pages';
import Blog from './components/Blog';
import Careers from './components/Careers';
import Privacy from './Privacy';
import TrackOrder from './components/TrackOrder';
import ShippingPolicy from './ShippingPolicy';
import ReturnExchange from './ReturnsExchange';
import JewelleryCare from './components/JewelleryCare';
import FAQ from './components/FAQ';
import BlogandUpdate from './components/BlogandUpdate';
import SignUp from './components/SignUp';
import Login from './pages/Login';
import ProductOverview from './components/ProductOverview';
import MyProfile from './components/MyProfile';
import axios from 'axios';
import AllOrders from './components/AllOrders';
import Wishlist from './components/Wishlist';
import OrderHistory from './components/OrderHistory';
import { initAuthToken } from './api';
import BlogsOverview from './components/BlogsOverview';
import AllProducts from './components/AllProducts';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { useTheme, useMediaQuery, Drawer } from '@mui/material';
import { SlidersHorizontal, X } from 'lucide-react';
import AllBlogs from './components/AllBlogs';
import InvoicePage from './components/InvoicePage';
import RudrakshaCalculator from './pages/RudrakshaCalculator';
import GemstoneRecommendation from './pages/GemstoneRecommendation';
import BraceletRecommendation from './pages/BraceletRecommendation';
import CaratRatti from './pages/CaratRatti';



// --- THEME CONFIGURATION ---
const theme = createTheme({
  palette: {
    primary: {
      main: '#103178', // Deep Blue
      light: '#eef2ff',
      dark: '#071636',
    },
    secondary: {
      main: '#e5d187', // Gold-ish
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#666666',
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
  },

  typography: {
    fontFamily: "'Montserrat', sans-serif",
    h1: { fontFamily: "'Montserrat',sans-serif", fontWeight: 700 },
    h2: { fontFamily: "'Montserrat',sans-serif", fontWeight: 700 },
    h3: { fontFamily: "'Montserrat',sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Montserrat',sans-serif", fontWeight: 700 },
    h5: { fontFamily: "'Montserrat',sans-serif", fontWeight: 700 },
    h6: { fontFamily: "'Montserrat',sans-serif", fontWeight: 600 },
    subtitle1: { fontFamily: "'Montserrat', sans-serif" },
    button: { fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: '1px' },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          textTransform: 'uppercase',
          padding: '12px 28px',
        },
        containedPrimary: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(16, 49, 120, 0.2)',
          }
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          '&:hover': {
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
          },
          transition: 'box-shadow 0.3s ease-in-out',
        }
      }
    }
  },
});

// --- PAGES ---

// 0. STATIC INFO PAGES
const InfoPages: React.FC<{ type: 'about' | 'contact' | 'policy' | 'stores' }> = ({ type }) => {
  return (
    <Box sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        {type === 'about' && (
          <>
            <Typography variant="h2" align="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3.75rem' } }}>Our Heritage</Typography>
            <Typography variant="subtitle1" align="center" color="text.secondary" paragraph sx={{ maxWidth: 800, mx: 'auto', mb: 6 }}>
              Since 1990, Lumière Joaillerie has been synonymous with elegance, artistry, and timeless beauty.
            </Typography>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1200"
              sx={{ width: '100%', height: { xs: 250, md: 400 }, objectFit: 'cover', borderRadius: 4, mb: 6 }}
            />
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h5" gutterBottom>Craftsmanship</Typography>
                <Typography color="text.secondary" paragraph>
                  Every piece of jewelry tells a story. Our master craftsmen blend traditional techniques with modern innovation to create heirlooms that last forever.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h5" gutterBottom>Ethical Sourcing</Typography>
                <Typography color="text.secondary" paragraph>
                  We are committed to conflict-free diamonds and ethically sourced gemstones. Our gold is recycled and refined to ensure minimal environmental impact.
                </Typography>
              </Grid>
            </Grid>
          </>
        )}

        {type === 'contact' && (
          <>
            <Typography variant="h2" align="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3.75rem' } }}>Contact Us</Typography>
            <Grid container spacing={8} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Typography variant="h5" gutterBottom>Get in Touch</Typography>
                <Typography color="text.secondary" paragraph>We are here to help you find the perfect piece.</Typography>

                <Stack spacing={3} sx={{ mt: 4 }}>
                  <Box display="flex" gap={2} alignItems="center">
                    <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main' }}><MapPin /></Avatar>
                    <Typography>123 Luxury Lane, Fashion District, Mumbai 400001</Typography>
                  </Box>
                  <Box display="flex" gap={2} alignItems="center">
                    <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main' }}><Phone /></Avatar>
                    <Typography>+91 98765 43210</Typography>
                  </Box>
                  <Box display="flex" gap={2} alignItems="center">
                    <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main' }}><Mail /></Avatar>
                    <Typography>concierge@lumiere.com</Typography>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 4, borderRadius: 2 }}>
                  <Typography variant="h6" gutterBottom>Send us a message</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}><TextField fullWidth label="Name" variant="outlined" /></Grid>
                    <Grid item xs={6}><TextField fullWidth label="Email" variant="outlined" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label="Message" multiline rows={4} variant="outlined" /></Grid>
                    <Grid item xs={12}><Button variant="contained" fullWidth size="large">Submit</Button></Grid>
                  </Grid>
                </Paper>
              </Grid>
            </Grid>
          </>
        )}

        {type === 'policy' && (
          <Container maxWidth="md">
            <Typography variant="h2" align="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3.75rem' } }}>Policies</Typography>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h5" gutterBottom color="primary">Shipping Policy</Typography>
              <Typography paragraph color="text.secondary">
                We offer free insured shipping on all orders within India. International shipping is available at a flat rate of ₹2,500. Orders are typically processed within 2-3 business days. Custom orders may take 15-20 days.
              </Typography>

              <Typography variant="h5" gutterBottom color="primary" sx={{ mt: 4 }}>Returns & Exchanges</Typography>
              <Typography paragraph color="text.secondary">
                We offer a 15-day no-questions-asked return policy for all standard items. The product must be unused and in its original packaging with the tag intact. Custom-made jewelry is eligible for 80% buyback or exchange value.
              </Typography>

              <Typography variant="h5" gutterBottom color="primary" sx={{ mt: 4 }}>Lifetime Exchange</Typography>
              <Typography paragraph color="text.secondary">
                Exchange your Lumière jewelry anytime at prevailing gold and diamond rates, with a minimal deduction on making charges.
              </Typography>
            </Box>
          </Container>
        )}

        {type === 'stores' && (
          <>
            <Typography variant="h2" align="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3.75rem' } }}>Our Boutiques</Typography>
            <Grid container spacing={4} sx={{ mt: 4 }}>
              {[1, 2, 3].map((store) => (
                <Grid item xs={12} md={4} key={store}>
                  <Card>
                    <Box sx={{ height: 200, bgcolor: 'grey.200' }} />
                    <CardContent>
                      <Typography variant="h6" gutterBottom>Lumière {store === 1 ? 'Mumbai' : store === 2 ? 'Delhi' : 'Bangalore'}</Typography>
                      <Typography variant="body2" color="text.secondary">The Oberoi Shopping Arcade</Typography>
                      <Typography variant="body2" color="text.secondary">Daily: 10 AM - 9 PM</Typography>
                      <Button variant="outlined" fullWidth sx={{ mt: 2 }}>Get Directions</Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Container>
    </Box>
  );
};

// 1. HOME PAGE
const HomePage: React.FC<{
  addToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}> = ({ addToCart, onQuickView }) => {


  const [categoriesLoaded, setCategoriesLoaded] = useState(false);

  React.useEffect(() => {
    // ✅ FORCE HERO INTO VIEW
    window.scrollTo({ top: 0, behavior: 'instant' });

  }, []);

  if (!categoriesLoaded) {
    return (
      <>
        {/* ✅ SHOW HERO EVEN DURING LOADING */}
        <Hero />
        <CategorySection onLoaded={() => setCategoriesLoaded(true)} />

        <DiamondLoader
          belowHeader
          label="Welcome"
          text="Curating timeless jewels…"
        />
      </>
    );
  }

  return (
    <>
      <Hero />
      <CategorySection onLoaded={() => setCategoriesLoaded(true)} />
      <ProductList addToCart={addToCart} onQuickView={onQuickView} />
      {categoriesLoaded && <VideoBanner />}

      {categoriesLoaded && <ReelsSection />}
      {categoriesLoaded && <Features />}
      {categoriesLoaded && <BlogandUpdate />}
    </>
  );
};


// 2. CATEGORY PAGE

// 2. CATEGORY PAGE
const CategoryPage: React.FC<{
  addToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}> = ({ addToCart, onQuickView }) => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const subFromUrl = searchParams.get('sub');

  const subCategoryScrollRef = useRef<HTMLDivElement>(null);

  const scrollSubLeft = () => {
    subCategoryScrollRef.current?.scrollBy({
      left: -300,
      behavior: 'smooth'
    });
  };

  const scrollSubRight = () => {
    subCategoryScrollRef.current?.scrollBy({
      left: 300,
      behavior: 'smooth'
    });
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // ================= STATE =================
  const [selectedNavItem, setSelectedNavItem] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]); // Store all fetched products
  const [categoryInfo, setCategoryInfo] = useState<any>(null);
  const [subCategories, setSubCategories] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);
  const [productsLoading, setProductsLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false); // New state for load more
  const [subCategoryOpen, setSubCategoryOpen] = useState(false);
  const [navItems, setNavItems] = useState<string[]>([]);
  const [title, setTitle] = useState('Collection');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Pagination states
  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Temporary filter state - this will store changes until Apply is clicked
  const [tempFilters, setTempFilters] = useState({
    category: [] as string[],
    subCategory: [] as string[],
    brand: [] as string[],
    min: '',
    max: '',
    carat_min: '',
    carat_max: '',
    ratti_min: '',
    ratti_max: '',
    clarity: [] as string[],
    color_grade: [] as string[],
    cut: [] as string[],
    shape: [] as string[],
    origin: [] as string[],
    certification: [] as string[],
    treatment: [] as string[],
    hardness: [] as string[],
    refractive_index: [] as string[],
    searchTerm: ''
  });

  // Active filters - these are applied when fetching products
  const [activeFilters, setActiveFilters] = useState({
    category: [] as string[],
    subCategory: [] as string[],
    brand: [] as string[],
    min: '',
    max: '',
    carat_min: '',
    carat_max: '',
    ratti_min: '',
    ratti_max: '',
    clarity: [] as string[],
    color_grade: [] as string[],
    cut: [] as string[],
    shape: [] as string[],
    origin: [] as string[],
    certification: [] as string[],
    treatment: [] as string[],
    hardness: [] as string[],
    refractive_index: [] as string[],
    searchTerm: ''
  });

  const [filterOptions, setFilterOptions] = useState({
    color_grade: [] as string[],
    cut: [] as string[],
    origin: [] as string[],
    certification: [] as string[],
    treatment: [] as string[],
    shape: [] as string[],
    refractive_index: [] as string[],
    hardness: [] as string[],
    clarity: [] as string[]
  });

  /* ================= FILTER HANDLERS ================= */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTempFilters(prev => ({ ...prev, [name]: value }));
  };

  const toggleFilterArray = (key: keyof typeof tempFilters, value: string) => {
    setTempFilters(prev => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(value)
          ? arr.filter(v => v !== value)
          : [...arr, value]
      };
    });
  };

  const clearFilters = () => {
    setTempFilters({
      category: [],
      subCategory: [],
      brand: [],
      min: '',
      max: '',
      carat_min: '',
      carat_max: '',
      ratti_min: '',
      ratti_max: '',
      clarity: [],
      color_grade: [],
      cut: [],
      shape: [],
      origin: [],
      certification: [],
      treatment: [],
      hardness: [],
      refractive_index: [],
      searchTerm: ''
    });
  };

  const applyFilters = () => {
  console.log("🟡 APPLY FILTERS (TEMP):", tempFilters);
    setActiveFilters(tempFilters);
    setCurrentPage(1);
    setProducts([]);
    setAllProducts([]);
    setHasMore(true);
  };

  const BASE_URL = 'https://devpanel.online/meenakshi-jewels/api';
  const PRODUCT_IMAGE_BASE =
    'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';
  const CATEGORY_IMAGE_BASE =
    "https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/category/";
  const DUMMY_IMAGE =
    "https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png";

  /* ================= API 1: FETCH CATEGORY INFO ================= */
  useEffect(() => {
    const fetchCategoryInfo = async () => {
      if (!slug) return;
      setCategoryLoading(true);

      try {
        const res = await getCategoryDetails();
        const apiData = res?.data;

        if (apiData?.success === true && Array.isArray(apiData?.data)) {
          const cat = apiData.data.find((c: any) =>
            c.slug?.toLowerCase() === slug.toLowerCase()
          );

          if (cat) {
            setCategoryInfo(cat);
            setTitle(cat.name);
            setTempFilters(prev => ({
              ...prev,
              category: [cat.name],
            }));
            setActiveFilters(prev => ({
              ...prev,
              category: [cat.name],
            }));
            const items = getNavItemsForCategory(cat.name);
            setNavItems(items);
          } else {
            setCategoryInfo(null);
          }
        } else {
          setCategoryInfo(null);
        }
      } catch (err) {
        console.error('Category fetch error:', err);
        setCategoryInfo(null);
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategoryInfo();
  }, [slug]);

  /* ================= API: FETCH ALL CATEGORIES ================= */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await getCategoryDetails();

        if (res?.data?.success) {
          setCategories(res.data.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch categories', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchSubCategories = async () => {
      if (activeFilters.category.length === 0) {
        setSubCategories([]);
        return;
      }

      try {
        setLoadingSubCategories(true);
        const allSubs: any[] = [];

        for (const catName of activeFilters.category) {
          const cat = categories.find(c => c.name === catName);
          if (!cat?.id) continue;

          const res = await getSubAndSubSubCategory(cat.id);

          if (
            res?.success === true &&
            Array.isArray(res?.data?.category?.subCategories)
          ) {
            allSubs.push(...res.data.category.subCategories);
          }
        }

        const uniqueSubs = Array.from(
          new Map(allSubs.map(s => [s.id, s])).values()
        );

        setSubCategories(uniqueSubs);
      } catch (err) {
        console.error('❌ Sub category fetch error:', err);
        setSubCategories([]);
      } finally {
        setLoadingSubCategories(false);
      }
    };

    fetchSubCategories();
  }, [activeFilters.category, categories]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  /* ================= API 3: FETCH PRODUCTS WITH PAGINATION ================= */
  const fetchProducts = async (page: number = 1, append: boolean = false) => {
    if (!categoryInfo?.id) return;
console.log("🟢 FETCH PRODUCTS CALLED");
  console.log("📄 Page:", page);
  console.log("🎯 Active Filters:", activeFilters);
    if (page === 1) {
      setProductsLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const res = await getProductDetails(page); // Pass page number to API
      const apiData = res?.data;

      if (!apiData?.success || !Array.isArray(apiData.data)) {
        if (!append) setProducts([]);
        setHasMore(false);
        return;
      }

      // Since backend doesn't return pagination metadata,
      // we assume there are more products if we received exactly 4 items (our limit)
      const receivedCount = apiData.data.length;
      const hasMoreItems = receivedCount === 12; // If we got 4 items, assume there are more
      setHasMore(hasMoreItems);

      // Map the API data to your Product type
      const newProducts: Product[] = apiData.data.map((item: any) => {
        const images = item.images ? JSON.parse(item.images) : [];

        return {
          id: String(item.id),
          name: item.name,
          slug: item.slug,
          price: Number(item.unit_price),
          originalPrice: Number(item.unit_price), // Add this if you have original price
          image: item.thumbnail
            ? `${PRODUCT_IMAGE_BASE}${item.thumbnail}`
            : images[0]?.image_name
              ? `${PRODUCT_IMAGE_BASE}${images[0].image_name}`
              : DUMMY_IMAGE,
          hoverImage: images[1]?.image_name
            ? `${PRODUCT_IMAGE_BASE}${images[1].image_name}`
            : DUMMY_IMAGE,
          category: item.categoryName || '',
          subCategory: item.subCategoryName || '',
          brand: item.brandName
            ? item.brandName.toLowerCase().trim()
            : '',
          clarity: item.clarity?.toLowerCase() || '',
          color_grade: item.color_grade?.toLowerCase() || '',
          cut: item.cut?.toLowerCase() || '',
          shape: item.shape?.toLowerCase() || '',
          origin: item.origin?.toLowerCase() || '',
          certification: item.certification?.toLowerCase() || '',
          treatment: item.treatment?.toLowerCase() || '',
          rating: Number(item.rating || 0),
          reviews: Number(item.reviewCount || 0),
          metal: item.metal || '',
          purity: item.treatment || '',
          weight: item.carat_weight ? Number(item.carat_weight) : 0,
          ratti: item.ratti ? Number(item.ratti) : 0,
        };
      });

      // Apply active filters to the new products
      const filteredNewProducts = applyClientFilters(newProducts, activeFilters);

      

      if (append) {
        setAllProducts(prev => [...prev, ...filteredNewProducts]);
        setProducts(prev => [...prev, ...filteredNewProducts]);
      } else {
        setAllProducts(filteredNewProducts);
        setProducts(filteredNewProducts);
      }

    } catch (err) {
      console.error('Product fetch error:', err);
      if (!append) setProducts([]);
      setHasMore(false);
    } finally {
      if (page === 1) {
        setProductsLoading(false);
      } else {
        setLoadingMore(false);
      }
    }
  };

  // Helper function to apply filters to products
  const applyClientFilters = (productsToFilter: Product[], filtersToUse = activeFilters) => {
    const matchMultiFilter = (
      selected: string[],
      value?: string
    ) => {
      if (!selected.length) return true;
      if (!value) return false;
      return selected.includes(value.toLowerCase());
    };

    const normalize = (v?: string) =>
      v?.toLowerCase().trim().replace(/\s+/g, '-');

    return productsToFilter.filter(p => {
      // CATEGORY
      if (
        filtersToUse.category.length &&
        !filtersToUse.category.some(c =>
          normalize(c) === normalize(p.category)
        )
      ) return false;

      // SUB CATEGORY
      if (
        filtersToUse.subCategory.length &&
        !filtersToUse.subCategory.includes(normalize(p.subCategory))
      ) return false;

      // BRAND
      if (!matchMultiFilter(filtersToUse.brand, p.brand)) return false;

      // CLARITY
      if (!matchMultiFilter(filtersToUse.clarity, p.clarity)) return false;

      // COLOR
      if (!matchMultiFilter(filtersToUse.color_grade, p.color_grade)) return false;

      // CUT
      if (!matchMultiFilter(filtersToUse.cut, p.cut)) return false;

      // SHAPE
      if (!matchMultiFilter(filtersToUse.shape, p.shape)) return false;

      // ORIGIN
      if (!matchMultiFilter(filtersToUse.origin, p.origin)) return false;

      // CERTIFICATION
      if (!matchMultiFilter(filtersToUse.certification, p.certification)) return false;

      // TREATMENT
      if (!matchMultiFilter(filtersToUse.treatment, p.treatment)) return false;

      // SEARCH
      if (
        filtersToUse.searchTerm &&
        !p.name.toLowerCase().includes(filtersToUse.searchTerm.toLowerCase())
      ) return false;

      // PRICE
      if (filtersToUse.min && p.price < Number(filtersToUse.min)) return false;
      if (filtersToUse.max && p.price > Number(filtersToUse.max)) return false;

      // RATTI FILTER
      if (filtersToUse.ratti_min || filtersToUse.ratti_max) {
        const ratti = p.weight * 1.1;
        if (filtersToUse.ratti_min && ratti < Number(filtersToUse.ratti_min)) return false;
        if (filtersToUse.ratti_max && ratti > Number(filtersToUse.ratti_max)) return false;
      }

      return true;
    });
  };

  // Load more handler
  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchProducts(nextPage, true);
  };

  // Initial fetch and fetch when active filters change
  useEffect(() => {
    setCurrentPage(1);
    setProducts([]);
    setAllProducts([]);
    setHasMore(true);
    fetchProducts(1, false);
  }, [categoryInfo?.id, slug, activeFilters]);

  useEffect(() => {
    if (!categoryInfo) return;
    const items = getNavItemsForCategory(categoryInfo);
    setNavItems(items);
  }, [categoryInfo]);

  useEffect(() => {
    if (activeFilters.category.length > 0) {
      setSubCategoryOpen(true);
    } else {
      setSubCategoryOpen(false);
    }
  }, [activeFilters.category]);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const authToken = localStorage.getItem("authToken") || "Guest";
        const formData = new FormData();
        formData.append("programType", "getProductFiltersMain");
        formData.append("authToken", authToken);

        const res = await axios.post(
          `${BASE_URL}/ecom/products`,
          formData,
          {
            headers: {
              Authorization: "Bearer kasejfksjdhfywterjwefbdskgfhsdfjh"
            }
          }
        );

        console.log("filters", res)

        if (res?.data?.success) {
          setFilterOptions(res.data.data);
        }
      } catch (err) {
        console.error("Filter fetch error", err);
      }
    };

    fetchFilters();
  }, []);

  useEffect(() => {
    if (!subFromUrl) return;
    if (!subCategories.length) return;

    const normalized = subFromUrl.toLowerCase().trim();
    const exists = subCategories.some(
      sub => sub.name.toLowerCase().replace(/\s+/g, '-') === normalized
    );

    if (!exists) return;

    setTempFilters(prev => ({
      ...prev,
      subCategory: [normalized]
    }));
    setActiveFilters(prev => ({
      ...prev,
      subCategory: [normalized]
    }));
    setSubCategoryOpen(true);
  }, [subFromUrl, subCategories]);

  /* ================= NAV ITEMS HELPER ================= */
  const getNavItemsForCategory = (categoryInfo: any) => {
    if (!categoryInfo) return [];

    const category = categoryInfo.name?.toLowerCase();

    const GEMSTONE_NAV = [
      { key: 'about', label: 'About' },
      { key: 'how_to_wear', label: 'How to Wear' },
      { key: 'benefits', label: 'Benefits' },
      { key: 'types', label: 'Types' },
      { key: 'care_guide', label: 'Care Guide' },
      { key: 'faqs', label: 'FAQs' }
    ];

    const RUDRAKSHA_NAV = [
      { key: 'introduction', label: 'Introduction' },
      { key: 'how_to_wear', label: 'How to Wear' },
      { key: 'how_to_use', label: 'How to Use' },
      { key: 'benefits', label: 'Benefits' },
      { key: 'types', label: 'Types' },
      { key: 'clean_and_care', label: 'Care & Cleaning' },
      { key: 'faqs', label: 'FAQs' }
    ];

    const ALL_NAV = [
      { key: 'about', label: 'About' },
      { key: 'introduction', label: 'Introduction' },
      { key: 'how_to_wear', label: 'How to Wear' },
      { key: 'how_to_use', label: 'How to Use' },
      { key: 'benefits', label: 'Benefits' },
      { key: 'types', label: 'Types' },
      { key: 'care_guide', label: 'Care Guide' },
      { key: 'clean_and_care', label: 'Care & Cleaning' },
      { key: 'gift_ideas', label: 'Gift Ideas' },
      { key: 'faqs', label: 'FAQs' }
    ];

    let navConfig = ALL_NAV;

    if (category === 'gemstones' || category === 'mala') {
      navConfig = GEMSTONE_NAV;
    } else if (category === 'rudraksha' || category === 'bracelets') {
      navConfig = RUDRAKSHA_NAV;
    }

    return navConfig.filter(item => {
      return Boolean(categoryInfo[item.key]);
    });
  };

  /* ================= CONTENT RENDERER ================= */
  const renderContent = () => {
    if (!selectedNavItem || !categoryInfo) return null;

    const contentMap: Record<string, string | null> = {
      about: categoryInfo.about,
      introduction: categoryInfo.introduction,
      how_to_wear: categoryInfo.how_to_wear,
      how_to_use: categoryInfo.how_to_use,
      benefits: categoryInfo.benefits,
      types: categoryInfo.types,
      care_guide: categoryInfo.care_guide,
      clean_and_care: categoryInfo.clean_and_care,
      gift_ideas: categoryInfo.gift_ideas,
      faqs: categoryInfo.faqs
    };

    const content = contentMap[selectedNavItem];

    if (!content) return null;

    return (
      <Box>
        <Typography variant="h4" gutterBottom color="primary">
          {navItems.find(n => n.key === selectedNavItem)?.label}
        </Typography>

        <Box
          sx={{ color: 'text.secondary', lineHeight: 1.8 }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </Box>
    );
  };

  /* ================= RENDER ================= */
  if (categoryLoading) {
    return (
      <>
        <Box
          sx={{
            height: { xs: 200, md: 300 },
            bgcolor: 'grey.100'
          }}
        />
        <DiamondLoader
          belowHeader
          label="Loading Collection"
          text="Fetching category details…"
        />
      </>
    );
  }

  if (!categoryInfo) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">Category not found</Typography>
        <Button component={RouterLink} to="/" variant="outlined" sx={{ mt: 2 }}>
          Go Home
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', pb: 8 }}>
      {/* 2. TAB NAVIGATION */}
      {navItems.length > 0 && (
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: {
                xs: 'flex-start',
                md: 'center'
              },
              gap: {
                xs: 1.5,
                md: 3
              },
              mt: { xs: 1, md: 2 },
              mb: { xs: 2, md: 2 },
              py: { xs: 1, md: 2 },
              overflowX: { xs: 'auto', md: 'visible' },
              WebkitOverflowScrolling: 'touch',
              scrollSnapType: { xs: 'x mandatory', md: 'none' },
              px: { xs: 1, md: 0 },
              '&::-webkit-scrollbar': { display: 'none' }
            }}
          >
            {navItems.map(item => {
              const isActive = selectedNavItem === item.key;

              return (
                <Box
                  key={item.key}
                  onClick={() =>
                    setSelectedNavItem(prev =>
                      prev === item.key ? null : item.key
                    )
                  }
                  sx={{
                    flexShrink: { xs: 0, md: 1 },
                    scrollSnapAlign: { xs: 'start', md: 'none' },
                    whiteSpace: { xs: 'nowrap', md: 'normal' },
                    px: { xs: 2, md: 1.5 },
                    py: { xs: 0.75, md: 0.75 },
                    borderRadius: { xs: 999, md: 1 },
                    fontSize: { xs: '0.8rem', md: '0.95rem' },
                    fontWeight: isActive ? 700 : 500,
                    bgcolor: {
                      xs: isActive ? 'primary.main' : 'grey.100',
                      md: 'transparent'
                    },
                    color: {
                      xs: isActive
                        ? 'primary.contrastText'
                        : 'text.primary',
                      md: isActive ? 'primary.main' : 'text.primary'
                    },
                    border: {
                      xs: '1px solid',
                      md: 'none'
                    },
                    borderColor: {
                      xs: isActive ? 'primary.main' : 'divider',
                      md: 'transparent'
                    },
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                >
                  {item.label}
                </Box>
              );
            })}
          </Box>
        </Container>
      )}

      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* ================= LEFT : FILTERS SIDEBAR ================= */}
          {!isMobile && (
            <Grid item xs={12} md={3}>
              <Paper
                elevation={0}
                sx={{
                  position: 'sticky',
                  top: 24,
                  maxHeight: 'calc(100vh - 48px)',
                  overflowY: 'auto',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  '&::-webkit-scrollbar': { width: '5px' },
                  '&::-webkit-scrollbar-track': { background: 'transparent' },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: 'rgba(0,0,0,0.1)',
                    borderRadius: '10px'
                  },
                  '&::-webkit-scrollbar-thumb:hover': {
                    backgroundColor: 'rgba(0,0,0,0.2)'
                  }
                }}
              >
                {/* ================= HEADER with Apply and Clear buttons ================= */}
                <Box
                  sx={{
                    p: 2.5,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'grey.50',
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12
                  }}
                >
                  {/* TOP ROW */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Typography variant="subtitle1" fontWeight={700}>
                      Filters
                    </Typography>

                    <Button
                      size="small"
                      onClick={clearFilters}
                      sx={{
                        textTransform: 'none',
                        fontSize: '0.8rem',
                        color: 'text.secondary',
                        '&:hover': {
                          color: 'error.main',
                          bgcolor: 'error.lighter'
                        }
                      }}
                    >
                      Clear all
                    </Button>
                  </Stack>

                  {/* APPLY BUTTON (separate row) */}
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={applyFilters}
                    sx={{
                      mt: 2,
                      borderRadius: 2,
                      textTransform: 'none',
                      fontWeight: 600
                    }}
                  >
                    Apply Filters
                  </Button>
                </Box>

                <Box sx={{ p: 2.5 }}>
                  {/* ================= SEARCH ================= */}
                  <TextField
                    fullWidth
                    size="small"
                    name="searchTerm"
                    value={tempFilters.searchTerm}
                    onChange={handleInputChange}
                    placeholder="Search..."
                    sx={{ mb: 4 }}
                  />

                  {/* ================= PRICE ================= */}
                  <Typography variant="overline" fontWeight={700}>
                    Price Range
                  </Typography>
                  <Stack direction="row" spacing={1} mb={4}>
                    <TextField
                      size="small"
                      name="min"
                      placeholder="Min"
                      type="number"
                      value={tempFilters.min}
                      onChange={handleInputChange}
                      fullWidth
                    />
                    <TextField
                      size="small"
                      name="max"
                      placeholder="Max"
                      type="number"
                      value={tempFilters.max}
                      onChange={handleInputChange}
                      fullWidth
                    />
                  </Stack>

                  {/* ================= CARAT ================= */}
                  <Typography variant="overline" fontWeight={700}>
                    Carat Weight
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <TextField
                      size="small"
                      name="carat_min"
                      placeholder="0.0"
                      type="number"
                      value={tempFilters.carat_min}
                      onChange={handleInputChange}
                      fullWidth
                    />
                    <TextField
                      size="small"
                      name="carat_max"
                      placeholder="5.0"
                      type="number"
                      value={tempFilters.carat_max}
                      onChange={handleInputChange}
                      fullWidth
                    />
                  </Stack>

                  {/* RATTI */}
                  <Typography variant="overline" fontWeight={700}>
                    Ratti
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <TextField
                      size="small"
                      name="ratti_min"
                      placeholder="Min"
                      type="number"
                      inputProps={{ step: "0.01" }}
                      value={tempFilters.ratti_min}
                      onChange={handleInputChange}
                      fullWidth
                    />
                    <TextField
                      size="small"
                      name="ratti_max"
                      placeholder="Max"
                      type="number"
                      inputProps={{ step: "0.01" }}
                      value={tempFilters.ratti_max}
                      onChange={handleInputChange}
                      fullWidth
                    />
                  </Stack>
                </Box>

                <Divider />

                {/* ================= CATEGORY ================= */}
                <Accordion defaultExpanded disableGutters elevation={0}>
                  <AccordionSummary expandIcon="▼">
                    <Typography fontWeight={700}>CATEGORY</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Stack spacing={0.5}>
                      {categories.map(cat => (
                        <FormControlLabel
                          key={cat.id}
                          control={
                            <Checkbox
                              size="small"
                              checked={tempFilters.category.includes(cat.name)}
                              onChange={() =>
                                toggleFilterArray('category', cat.name)
                              }
                            />
                          }
                          label={cat.name}
                        />
                      ))}
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                <Divider />

                {/* ================= SUB CATEGORY ================= */}
                <Accordion
                  expanded={subCategoryOpen}
                  onChange={(_, expanded) => {
                    if (!activeFilters.category.length) return;
                    setSubCategoryOpen(expanded);
                  }}
                  disableGutters
                  elevation={0}
                >
                  <AccordionSummary expandIcon="▼">
                    <Typography fontWeight={700}>SUB CATEGORY</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Stack spacing={0.5}>
                      {subCategories.map(sub => {
                        const slugified = sub.name.toLowerCase().replace(/\s+/g, '-');
                        return (
                          <FormControlLabel
                            key={sub.id}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.subCategory.includes(slugified)}
                                onChange={() =>
                                  toggleFilterArray('subCategory', slugified)
                                }
                              />
                            }
                            label={sub.name}
                          />
                        );
                      })}
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                <Divider />

                {/* ================= OTHER FILTERS ================= */}
                <Box
                  sx={{
                    opacity: activeFilters.subCategory.length ? 1 : 0.4,
                    pointerEvents: activeFilters.subCategory.length ? 'auto' : 'none'
                  }}
                >
                  {/* BRAND */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>BRAND</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {['Meenakshi Jewels'].map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.brand.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('brand', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* CLARITY */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>CLARITY</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.clarity || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.clarity.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('clarity', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* COLOR */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>COLOR</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.color_grade || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.color_grade.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('color_grade', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* CUT */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>CUT</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.cut || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.cut.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('cut', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* SHAPE */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>SHAPE</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.shape || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.shape.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('shape', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* ORIGIN */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>ORIGIN</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.origin || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.origin.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('origin', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* CERTIFICATION */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>CERTIFICATION</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.certification || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.certification.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('certification', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* TREATMENT */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>TREATMENT</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.treatment || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.treatment.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('treatment', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* HARDNESS */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>HARDNESS</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.hardness || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.hardness.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('hardness', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  <Divider />

                  {/* REFRACTIVE INDEX */}
                  <Accordion disableGutters elevation={0}>
                    <AccordionSummary expandIcon="▼">
                      <Typography fontWeight={700}>REFRACTIVE INDEX</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={0.5}>
                        {(filterOptions.refractive_index || []).map(v => (
                          <FormControlLabel
                            key={v}
                            control={
                              <Checkbox
                                size="small"
                                checked={tempFilters.refractive_index.includes(v.toLowerCase())}
                                onChange={() =>
                                  toggleFilterArray('refractive_index', v.toLowerCase())
                                }
                              />
                            }
                            label={v}
                          />
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              </Paper>
            </Grid>
          )}

          {/* ================= RIGHT : CONTENT + PRODUCTS ================= */}
          <Grid item xs={12} md={9}>
            {/* INFO CONTENT */}
            {selectedNavItem && (
              <Box
                sx={{
                  mb: 5,
                  p: { xs: 3, md: 5 },
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                {renderContent()}
              </Box>
            )}

            {/* SUB CATEGORIES */}
            {subCategories.length > 0 && (
              <Box sx={{ mb: 6, mt: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" fontWeight={800} color="text.primary">
                    Shop by Sub Categories
                  </Typography>
                  <Divider sx={{ flexGrow: 1, ml: 3 }} />
                </Box>

                <Box sx={{ position: 'relative' }}>
                  {/* LEFT ARROW */}
                  {!isMobile && subCategories.length > 0 && (
                    <IconButton
                      onClick={scrollSubLeft}
                      sx={{
                        position: 'absolute',
                        left: 4,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 10,
                        bgcolor: 'background.paper',
                        boxShadow: 3
                      }}
                    >
                      <ChevronLeft />
                    </IconButton>
                  )}

                  {/* SCROLL CONTAINER */}
                  <Box
                    ref={subCategoryScrollRef}
                    sx={{
                      display: 'flex',
                      gap: 0.7,
                      overflowX: 'auto',
                      py: 2,
                      WebkitOverflowScrolling: 'touch',
                      scrollSnapType: { xs: 'x mandatory', md: 'none' },
                      scrollbarWidth: 'none',
                      '&::-webkit-scrollbar': { display: 'none' }
                    }}
                  >
                    {subCategories.map(sub => {
                      const slugified = sub.name.toLowerCase().replace(/\s+/g, '-');
                      const isSelected = activeFilters.subCategory.includes(slugified);
                      const imageUrl = sub.icon
                        ? `${CATEGORY_IMAGE_BASE}${sub.icon}`
                        : DUMMY_IMAGE;

                      return (
                        <Box
                          key={sub.id}
                          sx={{
                            minWidth: { xs: 200, sm: 240, md: 280 },
                            width: { xs: 200, sm: 240, md: 280 },
                            flexShrink: 0,
                            scrollSnapAlign: 'start',
                            textAlign: 'center'
                          }}
                        >
                          <Paper
                            elevation={isSelected ? 4 : 0}
                            onClick={() => {
                              toggleFilterArray('subCategory', slugified);
                              // Don't apply filters immediately, just update temp
                            }}
                            sx={{
                              cursor: 'pointer',
                              p: 1,
                              borderRadius: 3,
                              bgcolor: isSelected ? 'background.paper' : 'transparent',
                              border: '1px solid',
                              borderColor: isSelected ? 'primary.main' : 'transparent',
                              transition: 'all 0.3s',
                              '&:hover': {
                                transform: 'translateY(-5px)',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                              }
                            }}
                          >
                            <Box
                              component="img"
                              src={imageUrl}
                              alt={sub.name}
                              onError={(e: any) => {
                                e.target.onerror = null;
                                e.target.src = DUMMY_IMAGE;
                              }}
                              sx={{
                                width: 80,
                                height: 80,
                                borderRadius: '50%',
                                objectFit: 'cover',
                                mb: 1.5
                              }}
                            />

                            <Typography
                              variant="body2"
                              fontWeight={isSelected ? 700 : 500}
                              color={isSelected ? 'primary.main' : 'text.primary'}
                              noWrap
                            >
                              {sub.name}
                            </Typography>
                          </Paper>
                        </Box>
                      );
                    })}
                  </Box>

                  {/* RIGHT ARROW */}
                  {!isMobile && subCategories.length > 0 && (
                    <IconButton
                      onClick={scrollSubRight}
                      sx={{
                        position: 'absolute',
                        right: 4,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 10,
                        bgcolor: 'background.paper',
                        boxShadow: 3
                      }}
                    >
                      <ChevronRight />
                    </IconButton>
                  )}
                </Box>
              </Box>
            )}

            {isMobile && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                  p: 1.5,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper'
                }}
              >
                <Typography fontWeight={700}>
                  {products.length} Results
                </Typography>

                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<SlidersHorizontal size={16} />}
                  onClick={() => setMobileFiltersOpen(true)}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Filters
                </Button>
                <Drawer
                  anchor="bottom"
                  open={mobileFiltersOpen}
                  onClose={() => setMobileFiltersOpen(false)}
                  PaperProps={{
                    sx: {
                      height: '85vh',
                      borderTopLeftRadius: 16,
                      borderTopRightRadius: 16
                    }
                  }}
                >
                  {/* HEADER */}
                  <Box
                    sx={{
                      p: 2,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid',
                      borderColor: 'divider'
                    }}
                  >
                    <Typography fontWeight={700}>Filters</Typography>
                    <IconButton onClick={() => setMobileFiltersOpen(false)}>
                      <X size={18} />
                    </IconButton>
                  </Box>

                  {/* FILTER CONTENT (REUSED, WITH tempFilters) */}
                  <Box sx={{ overflowY: 'auto', pb: 10 }}>
                    <Paper
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        bgcolor: 'background.paper',
                      }}
                    >
                      <Box
                        sx={{
                          p: 2.5,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          borderBottom: '1px solid',
                          borderColor: 'divider',
                          bgcolor: 'grey.50',
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight={700}>
                          Filters
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            onClick={clearFilters}
                            sx={{
                              fontSize: '0.75rem',
                              textTransform: 'none',
                              color: 'text.secondary',
                              minWidth: 'auto',
                              px: 1,
                            }}
                          >
                            Clear all
                          </Button>
                        </Box>
                      </Box>

                      <Box sx={{ p: 2.5 }}>
                        {/* SEARCH */}
                        <TextField
                          fullWidth
                          size="small"
                          name="searchTerm"
                          value={tempFilters.searchTerm}
                          onChange={handleInputChange}
                          placeholder="Search..."
                          sx={{ mb: 4 }}
                        />

                        {/* PRICE RANGE */}
                        <Typography variant="overline" fontWeight={700}>
                          Price Range
                        </Typography>
                        <Stack direction="row" spacing={1} mb={4}>
                          <TextField
                            size="small"
                            name="min"
                            placeholder="Min"
                            type="number"
                            value={tempFilters.min}
                            onChange={handleInputChange}
                            fullWidth
                          />
                          <TextField
                            size="small"
                            name="max"
                            placeholder="Max"
                            type="number"
                            value={tempFilters.max}
                            onChange={handleInputChange}
                            fullWidth
                          />
                        </Stack>

                        {/* CARAT WEIGHT */}
                        <Typography variant="overline" fontWeight={700}>
                          Carat Weight
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <TextField
                            size="small"
                            name="carat_min"
                            placeholder="0.0"
                            type="number"
                            value={tempFilters.carat_min}
                            onChange={handleInputChange}
                            fullWidth
                          />
                          <TextField
                            size="small"
                            name="carat_max"
                            placeholder="5.0"
                            type="number"
                            value={tempFilters.carat_max}
                            onChange={handleInputChange}
                            fullWidth
                          />
                        </Stack>

                        {/* RATTI */}
                        <Typography variant="overline" fontWeight={700}>
                          Ratti
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <TextField
                            size="small"
                            name="ratti_min"
                            placeholder="Min"
                            type="number"
                            inputProps={{ step: "0.01" }}
                            value={tempFilters.ratti_min}
                            onChange={handleInputChange}
                            fullWidth
                          />
                          <TextField
                            size="small"
                            name="ratti_max"
                            placeholder="Max"
                            type="number"
                            inputProps={{ step: "0.01" }}
                            value={tempFilters.ratti_max}
                            onChange={handleInputChange}
                            fullWidth
                          />
                        </Stack>
                      </Box>

                      <Divider />

                      {/* CATEGORY */}
                      <Accordion defaultExpanded disableGutters elevation={0}>
                        <AccordionSummary expandIcon="▼">
                          <Typography fontWeight={700}>CATEGORY</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Stack spacing={0.5}>
                            {categories.map(cat => (
                              <FormControlLabel
                                key={cat.id}
                                control={
                                  <Checkbox
                                    size="small"
                                    checked={tempFilters.category.includes(cat.name)}
                                    onChange={() =>
                                      toggleFilterArray('category', cat.name)
                                    }
                                  />
                                }
                                label={cat.name}
                              />
                            ))}
                          </Stack>
                        </AccordionDetails>
                      </Accordion>

                      <Divider />

                      {/* SUB CATEGORY */}
                      <Accordion
                        expanded={subCategoryOpen}
                        onChange={(_, expanded) => {
                          if (!activeFilters.category.length) return;
                          setSubCategoryOpen(expanded);
                        }}
                        disableGutters
                        elevation={0}
                      >
                        <AccordionSummary expandIcon="▼">
                          <Typography fontWeight={700}>SUB CATEGORY</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Stack spacing={0.5}>
                            {subCategories.map(sub => {
                              const slugified = sub.name.toLowerCase().replace(/\s+/g, '-');
                              return (
                                <FormControlLabel
                                  key={sub.id}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.subCategory.includes(slugified)}
                                      onChange={() =>
                                        toggleFilterArray('subCategory', slugified)
                                      }
                                    />
                                  }
                                  label={sub.name}
                                />
                              );
                            })}
                          </Stack>
                        </AccordionDetails>
                      </Accordion>

                      <Divider />

                      {/* OTHER FILTERS */}
                      <Box
                        sx={{
                          opacity: activeFilters.subCategory.length ? 1 : 0.4,
                          pointerEvents: activeFilters.subCategory.length ? 'auto' : 'none'
                        }}
                      >
                        {/* BRAND */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>BRAND</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {['Meenakshi Jewels'].map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.brand.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('brand', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* CLARITY */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>CLARITY</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.clarity || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.clarity.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('clarity', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* COLOR */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>COLOR</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.color_grade || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.color_grade.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('color_grade', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* CUT */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>CUT</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.cut || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.cut.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('cut', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* SHAPE */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>SHAPE</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.shape || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.shape.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('shape', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* ORIGIN */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>ORIGIN</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.origin || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.origin.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('origin', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* CERTIFICATION */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>CERTIFICATION</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.certification || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.certification.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('certification', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* TREATMENT */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>TREATMENT</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.treatment || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.treatment.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('treatment', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* HARDNESS */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>HARDNESS</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.hardness || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.hardness.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('hardness', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>

                        <Divider />

                        {/* REFRACTIVE INDEX */}
                        <Accordion disableGutters elevation={0}>
                          <AccordionSummary expandIcon="▼">
                            <Typography fontWeight={700}>REFRACTIVE INDEX</Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Stack spacing={0.5}>
                              {(filterOptions.refractive_index || []).map(v => (
                                <FormControlLabel
                                  key={v}
                                  control={
                                    <Checkbox
                                      size="small"
                                      checked={tempFilters.refractive_index.includes(v.toLowerCase())}
                                      onChange={() =>
                                        toggleFilterArray('refractive_index', v.toLowerCase())
                                      }
                                    />
                                  }
                                  label={v}
                                />
                              ))}
                            </Stack>
                          </AccordionDetails>
                        </Accordion>
                      </Box>
                    </Paper>
                  </Box>

                  {/* FOOTER with Apply button */}
                  <Box
                    sx={{
                      position: 'sticky',
                      bottom: 0,
                      p: 2,
                      bgcolor: 'background.paper',
                      borderTop: '1px solid',
                      borderColor: 'divider'
                    }}
                  >
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() => {
                        applyFilters();
                        setMobileFiltersOpen(false);
                      }}
                      sx={{ borderRadius: 50 }}
                    >
                      Apply Filters
                    </Button>
                  </Box>
                </Drawer>
              </Box>
            )}

            {/* PRODUCTS HEADER */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 4,
                pb: 2,
                borderBottom: '1px solid',
                borderColor: 'divider'
              }}
            >
              <Typography variant="h6" fontWeight={700}>
                Showing {products.length} Results
              </Typography>
            </Box>

            {/* PRODUCT GRID */}
            {productsLoading && currentPage === 1 ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <DiamondLoader
                  label="Loading Products"
                  text="Fetching your gemstones..."
                />
              </Box>
            ) : products.length > 0 ? (
              <>
                <Grid container spacing={{ xs: 2, md: 3 }}>
                  {products.map(product => (
                    <Grid item xs={6} sm={6} lg={4} xl={4} key={product.id}>
                      <ProductCard
                        product={product}
                        addToCart={addToCart}
                        onQuickView={onQuickView}
                        onClick={() => { }}
                      />
                    </Grid>
                  ))}
                </Grid>

                {/* LOAD MORE BUTTON */}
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
                        minWidth: 200,
                        '&:hover': {
                          borderWidth: 2,
                          bgcolor: 'rgba(0,0,0,0.03)'
                        },
                        '&.Mui-disabled': {
                          borderColor: 'divider'
                        }
                      }}
                    >
                      {loadingMore ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box
                            component="span"
                            sx={{
                              width: 16,
                              height: 16,
                              borderRadius: '50%',
                              border: '2px solid',
                              borderColor: 'primary.main',
                              borderTopColor: 'transparent',
                              animation: 'spin 1s linear infinite',
                              '@keyframes spin': {
                                '0%': { transform: 'rotate(0deg)' },
                                '100%': { transform: 'rotate(360deg)' }
                              }
                            }}
                          />
                          Loading...
                        </Box>
                      ) : (
                        'Load More Products'
                      )}
                    </Button>
                  </Box>
                )}

                {/* END OF RESULTS MESSAGE */}
                {!hasMore && products.length > 0 && (
                  <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <Typography color="text.secondary">
                      You've reached the end of the collection
                    </Typography>
                  </Box>
                )}
              </>
            ) : (
              <Paper sx={{ textAlign: 'center', py: 12, borderRadius: 3, bgcolor: 'background.paper' }} elevation={0}>
                <Box component="img" src="/empty-state.png" sx={{ width: 120, mb: 2, opacity: 0.5 }} onError={(e) => e.target.style.display = 'none'} />
                <Typography variant="h5" fontWeight={600} color="text.primary" gutterBottom>
                  No products found
                </Typography>
                <Typography color="text.secondary">
                  Try adjusting your filters to find what you're looking for.
                </Typography>
              </Paper>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

// 3. PRODUCT PAGE
const ProductPage: React.FC<{ addToCart: (p: Product) => void, onQuickView: (p: Product) => void }> = ({ addToCart, onQuickView }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(product?.image);
  const [selectedOption, setSelectedOption] = useState<string>('option1');

  useEffect(() => {
    if (product) setSelectedImage(product.image);
  }, [product]);

  if (!product) return <Container sx={{ py: 10, textAlign: 'center' }}>Product not found</Container>;

  const isGemstone = product.category === 'Gemstones';

  const options = isGemstone ? [
    { id: 'option1', label: 'Loose Gemstone', icon: <Gem size={28} strokeWidth={1.5} /> },
    { id: 'option2', label: 'Ring', icon: <Box sx={{ width: 24, height: 24, border: '2px solid currentColor', borderRadius: '50%' }} /> },
    { id: 'option3', label: 'Pendant', icon: <Box sx={{ width: 2, height: 16, bgcolor: 'currentColor', mx: 'auto' }}><Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'currentColor', transform: 'translate(-4px, 14px)' }} /></Box> }
  ] : [
    { id: 'option1', label: 'Rose Gold', icon: <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: '#E0BFB8', border: 1, borderColor: 'divider' }} /> },
    { id: 'option2', label: 'Yellow Gold', icon: <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: '#E5D187', border: 1, borderColor: 'divider' }} /> },
    { id: 'option3', label: 'White Gold', icon: <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: '#E6E6E6', border: 1, borderColor: 'divider' }} /> }
  ];

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const specs = [
    { label: 'Gemstone', value: product.name },
    { label: 'Carat Weight', value: '9.76 Ct' },
    { label: 'Shape', value: 'Cushion Mixed Cut' },
    { label: 'Color', value: product.category === 'Gemstones' ? 'Natural' : product.metal },
    { label: 'Composition', value: 'Natural' },
    { label: 'Treatment', value: 'Unheated / Untreated' },
    { label: 'Certification', value: 'IGI / GIA' },
  ];

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 8 }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">Home</Link>
          <Link component={RouterLink} to={`/category/${product.category.toLowerCase()}`} color="inherit" underline="hover">{product.category}</Link>
          <Typography color="text.primary">{product.name}</Typography>
        </Breadcrumbs>

        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mt: 1, mb: 8 }}>
          {/* LEFT: Images */}
          <Grid item xs={12} md={6}>
            <Box sx={{
              border: 1, borderColor: 'divider', borderRadius: 2, mb: 3, p: 2,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              minHeight: { xs: 300, md: 400 }, bgcolor: 'white'
            }}>
              <Box component="img" src={selectedImage} alt={product.name} sx={{ maxWidth: '100%', maxHeight: { xs: 300, md: 400 }, objectFit: 'contain' }} />
            </Box>
            <Grid container spacing={2}>
              {[product.image, product.hoverImage, product.image].map((img, idx) => (
                <Grid item xs={3} key={idx}>
                  <Button
                    onClick={() => setSelectedImage(img)}
                    sx={{ p: 1, border: 1, borderColor: selectedImage === img ? 'primary.main' : 'divider', borderRadius: 2, width: '100%', height: '100%', display: 'block' }}
                  >
                    <Box component="img" src={img} sx={{ width: '100%', borderRadius: 1 }} />
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* RIGHT: Info */}
          <Grid item xs={12} md={6}>
            <Typography variant="h3" color="primary.main" gutterBottom sx={{ fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
              {product.name} {isGemstone && "- 9.76 Carats"}
            </Typography>

            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4, pb: 4, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="h4" fontWeight="bold" sx={{ fontSize: '1.35rem' }}>₹{product.price.toLocaleString()}</Typography>
              {product.originalPrice && (
                <>
                  <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                    ₹{product.originalPrice.toLocaleString()}
                  </Typography>
                  <Chip label={`${discount}% OFF`} color="error" size="small" sx={{ borderRadius: 1, fontWeight: 'bold' }} />
                </>
              )}
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 4 }}>
              <Typography variant="subtitle2" sx={{ letterSpacing: 1, textTransform: 'uppercase' }}>SKU:</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>{product.id.toUpperCase()}_LUM24</Typography>
            </Stack>

            {/* Options Dropdown */}
            <Grid container alignItems="center" spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={3}>
                <Typography variant="subtitle2" color="text.secondary" fontWeight="bold">
                  {isGemstone ? "Energization:" : "Packaging:"}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Select fullWidth size="small" defaultValue="Standard" sx={{ fontWeight: 'bold' }}>
                  <MenuItem value="Standard">Standard (Included)</MenuItem>
                  <MenuItem value="Premium">Premium (+₹500)</MenuItem>
                </Select>
              </Grid>
            </Grid>

            {/* Wear Options */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Select Type: <Box component="span" color="text.primary" fontWeight="bold">{options.find(o => o.id === selectedOption)?.label}</Box>
              </Typography>
              <Stack direction="row" spacing={3}>
                {options.map((opt) => (
                  <Button
                    key={opt.id}
                    onClick={() => setSelectedOption(opt.id)}
                    sx={{
                      display: 'flex', flexDirection: 'column', gap: 1, p: 1, minWidth: 80, height: 'auto', borderRadius: 2,
                      color: selectedOption === opt.id ? 'primary.main' : 'text.disabled'
                    }}
                  >
                    <Box sx={{
                      width: 60, height: 60, borderRadius: '50%', border: 1,
                      borderColor: selectedOption === opt.id ? 'primary.main' : 'divider',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      bgcolor: selectedOption === opt.id ? 'white' : 'grey.100',
                      boxShadow: selectedOption === opt.id ? 2 : 0
                    }}>
                      <Box sx={{ opacity: selectedOption === opt.id ? 1 : 0.5, color: 'inherit' }}>
                        {opt.icon}
                      </Box>
                    </Box>
                    <Typography variant="caption" fontWeight="bold">{opt.label}</Typography>
                  </Button>
                ))}
              </Stack>
            </Box>

            {/* CTA */}
            <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
              <Button
                onClick={() => addToCart(product)}
                variant="contained"
                fullWidth
                size="large"
              >
                Add to Cart
              </Button>
              <IconButton sx={{ border: 1, borderColor: 'divider', width: 50, height: 50 }}>
                <Heart size={20} />
              </IconButton>
            </Stack>
          </Grid>
        </Grid>

        {/* DESCRIPTION & SPECS */}
        <Grid container spacing={8} sx={{ mb: 8 }}>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" color="primary.main" gutterBottom sx={{ mb: 3 }}>Description</Typography>
            <Typography paragraph color="text.secondary" sx={{ lineHeight: 1.8 }}>
              Experience the divine energy of this {product.name}. Carefully selected for its vibrant hue and exceptional clarity, this piece is a testament to nature's artistry.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h4" color="primary.main" gutterBottom sx={{ mb: 3 }}>Specifications</Typography>
            <TableContainer component={Paper} variant="outlined" sx={{ bgcolor: 'grey.50' }}>
              <Table size="small">
                <TableBody>
                  {specs.map((spec, i) => (
                    <TableRow key={i}>
                      <TableCell sx={{ color: 'text.secondary', borderBottom: i === specs.length - 1 ? 'none' : undefined }}>{spec.label}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 'bold', color: 'primary.main', borderBottom: i === specs.length - 1 ? 'none' : undefined }}>{spec.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" align="center" gutterBottom sx={{ mb: 4 }}>Related Products</Typography>
            <Grid container spacing={{ xs: 2, md: 4 }}>
              {relatedProducts.map(p => (
                <Grid item xs={6} sm={6} md={3} key={p.id}>
                  <ProductCard product={p} addToCart={addToCart} onQuickView={onQuickView} onClick={function (): void {
                    throw new Error('Function not implemented.');
                  }} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

interface CartPageProps {
  cartItems: CartItem[];
  updateQty: (productId: number, qty: number) => void; // ✅ CORRECT
  removeItem: (id: number) => void;
  loadingCart: boolean;
}
// 4. CART PAGE
const CartPage: React.FC<CartPageProps> = ({
  cartItems,
  updateQty,
  removeItem,
  loadingCart
}) => {
  const navigate = useNavigate();

  const authToken = localStorage.getItem('authToken');

  const isLoggedIn =
    !!authToken && authToken !== 'Guest';


  /* ================= LOADING ================= */
  if (loadingCart) {
    return (
      <DiamondLoader
        belowHeader
        label="Loading Cart"
        text="Fetching your items…"
      />
    );
  }

  /* ================= NOT LOGGED IN ================= */
  if (!isLoggedIn) {
    return (
      <Container sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Please log in to view your cart
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          You need to be logged in to manage your shopping bag and checkout.
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/login')}
          sx={{ px: 6 }}
        >
          Login First
        </Button>
      </Container>
    );
  }




  const subtotal = cartItems.reduce((sum, item) => {
    return sum + item.finalPrice * item.quantity;
  }, 0);

  const totalTax = cartItems.reduce((sum, item) => {
    const price = item.finalPrice * item.quantity;
    const taxPercent = item.tax || 0;

    if (item.tax_model === 'include') {
      const taxPart = (price * taxPercent) / (100 + taxPercent);
      return sum + taxPart;
    } else {
      return sum + (price * taxPercent) / 100;
    }
  }, 0);

  const grandTotal =
    cartItems.reduce((sum, item) => {
      const price = item.finalPrice * item.quantity;
      const taxPercent = item.tax || 0;

      if (item.tax_model === 'include') {
        return sum + price;
      } else {
        return sum + price + (price * taxPercent) / 100;
      }
    }, 0);





  if (cartItems.length === 0) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>Your bag is empty</Typography>
        <Button component={RouterLink} to="/" variant="contained" sx={{ mt: 2 }}>Start Shopping</Button>
      </Container>
    );
  }



  return (
    <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: 'grey.50', minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          gutterBottom
          sx={{ mb: 4, fontSize: { xs: '2rem', md: '3rem' } }}
        >
          Shopping Bag
        </Typography>


        <Grid container spacing={4}>
          {/* CART ITEMS */}
          <Grid item xs={12} md={8}>
            <Stack spacing={3}>
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent
                    sx={{
                      display: 'flex',
                      gap: { xs: 2, md: 3 },
                      p: { xs: 2, md: 3 }
                    }}
                  >
                    <Avatar
                      src={item.image}
                      variant="rounded"
                      sx={{ width: { xs: 80, md: 100 }, height: { xs: 80, md: 100 } }}
                    />

                    <Box sx={{ flexGrow: 1 }}>
                      {/* TITLE + DELETE */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
                        >
                          {item.productName}
                        </Typography>

                        <IconButton
                          color="error"
                          onClick={() => removeItem(item.id)}
                          size="small"
                        >
                          <Trash2 size={18} />
                        </IconButton>
                      </Box>

                      {/* CATEGORY */}
                      <Typography variant="body2" color="text.secondary">
                        {item.category}
                      </Typography>

                      {/* PRICE DETAILS */}
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="body2">
                          Price: ₹{item.price.toLocaleString()}
                        </Typography>

                        <Typography variant="body2" color="error">
                          Discount: −₹{item.discount.toLocaleString()}
                        </Typography>

                        <Typography variant="body1" fontWeight="bold" color="primary">
                          Final Price: ₹{item.finalPrice.toLocaleString()}
                        </Typography>
                      </Box>

                      {/* QTY + TOTAL */}
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          mt: 2,
                          flexDirection: { xs: 'column', sm: 'row' },
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          gap: 1
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: 1,
                            borderColor: 'divider',
                            borderRadius: 1
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() =>
                              updateQty(Number(item.productId), Math.max(1, item.quantity - 1))
                            }
                          >
                            <Minus size={14} />
                          </IconButton>

                          <Typography
                            sx={{
                              minWidth: 32,
                              textAlign: 'center',
                              fontWeight: 600,
                              userSelect: 'none'
                            }}
                          >
                            {item.quantity}
                          </Typography>

                          <IconButton
                            size="small"
                            onClick={() => updateQty(Number(item.productId), item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </IconButton>

                        </Box>

                        <Typography
                          variant="h6"
                          sx={{
                            fontSize: { xs: '1rem', md: '1.25rem' },
                            alignSelf: { xs: 'flex-end', sm: 'auto' }
                          }}
                        >
                          ₹{(item.finalPrice * item.quantity).toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>

          {/* ORDER SUMMARY */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h5" gutterBottom>
                  Order Summary
                </Typography>

                <Divider sx={{ my: 2 }} />

                {/* SUBTOTAL */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography>Subtotal</Typography>
                  <Typography fontWeight="bold">
                    ₹{subtotal.toLocaleString()}
                  </Typography>
                </Box>

                {/* TAX (ALWAYS SHOWN) */}




                <Divider sx={{ my: 2 }} />

                {/* GRAND TOTAL */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                  <Typography variant="h6">Total</Typography>
                  <Typography variant="h6" color="primary">
                    ₹{grandTotal.toLocaleString()}
                  </Typography>
                </Box>

                <Button
                  component={RouterLink}
                  to="/checkout"
                  variant="contained"
                  fullWidth
                  size="large"
                >
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );

};

interface Address {
  id: number;
  contact_person_name: string;
  email: string;
  address_type: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  state: string;
  country: string;
  isDefault: number;
}

interface CartItem {
  id: number;
  productId: number;
  productName: string;
  category: string;
  price: number;
  discount: number;
  finalPrice: number;
  quantity: number;
  tax: number;
  tax_model: 'include' | 'exclude';
  image: string;
}

interface ShippingMethod {
  id: number;
  title: string;
  cost: number;
  duration: string;
}

/* ================= COMPONENT ================= */

const CheckoutPage: React.FC<{
  cartItems: CartItem[];
  refreshCart: () => void;
}> = ({ cartItems, refreshCart }) => {

  const navigate = useNavigate();
  const authToken = localStorage.getItem('authToken') || 'Guest'

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<number | null>(null);

  const [loadingCart, setLoadingCart] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [shippingMethods, setShippingMethods] = useState<ShippingMethod[]>([]);
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<number | null>(null);
  const [profile, setProfile] = useState<any>(null);

  const [addressForm, setAddressForm] = useState({
    contact_person_name: '',
    email: '',
    address_type: '',
    address: '',
    city: '',
    zip: '',
    phone: '',
    state: '',
    country: ''
  });

  const isPageLoading = loadingCart || placingOrder;

  const openAddAddress = () => {
    setIsEditing(false);
    setEditingId(null);
    setAddressForm({
      contact_person_name: profile?.name || "",
      email: profile?.email || "",
      address_type: "",
      address: "",
      city: "",
      zip: "",
      phone: profile?.phone || "",
      state: "",
      country: ""
    });
    setShowAddressForm(true);
  };

  const editAddress = (addr: Address) => {
    setAddressForm({
      contact_person_name: addr.contact_person_name,
      email: addr.email,
      address_type: addr.address_type,
      address: addr.address,
      city: addr.city,
      zip: addr.zip,
      phone: addr.phone,
      state: addr.state,
      country: addr.country
    });

    setEditingId(addr.id);
    setIsEditing(true);
    setShowAddressForm(true);
  };


  /* ================= FETCH CART ================= */

  const fetchCartDetails = async () => {
    try {
      setLoadingCart(true);

      const formData = new FormData();
      formData.append('programType', 'getCartDetails');
      formData.append('authToken', authToken || '');

      const res = await fetch(`${BASE_URL}/ecom/order`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (result?.success && Array.isArray(result.data)) {
        const mapped = result.data.map((item: any) => ({
          id: Number(item.id),
          productId: Number(item.product_id),
          productName: item.name,
          category: item.product_type || 'Product',
          price: Number(item.price),
          discount: Number(item.discount || 0),
          finalPrice: Number(item.price) - Number(item.discount || 0),
          quantity: Number(item.quantity),
          tax: Number(item.tax || 0),
          tax_model: item.tax_model || 'include',
          image: item.thumbnail
            ? `https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/${item.thumbnail}`
            : ''
        }));

        setCartItems(mapped);
      }
    } catch (err) {
      console.error('Cart fetch error:', err);
    } finally {
      setLoadingCart(false);
    }
  };

  /* ================= FETCH ADDRESSES ================= */

  const fetchAddresses = async () => {
    try {
      const formData = new FormData();
      formData.append('programType', 'getShippingAddressDetails');
      formData.append('authToken', authToken || '');

      const res = await fetch(`${BASE_URL}/users/user`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (result?.success) {
        setAddresses(result.data);
        const def = result.data.find((a: Address) => a.isDefault === 1);
        setSelectedAddress(def?.id || result.data[0]?.id);
      }
    } catch (err) {
      console.error('Address fetch error:', err);
    }
  };

  const saveAddress = async () => {
    try {
      const formData = new FormData();
      formData.append(
        'programType',
        isEditing ? 'updateShippingAddress' : 'addShippingAddress'
      );
      formData.append('authToken', authToken || '');

      Object.entries(addressForm).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (isEditing && editingId) {
        formData.append('id', String(editingId));
      }

      const res = await fetch(`${BASE_URL}/users/user`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (!result?.success) {
        toast.error(result?.message || 'Failed to save address');
        return;
      }

      toast.success(isEditing ? 'Address updated' : 'Address added');

      setShowAddressForm(false);
      setIsEditing(false);
      setEditingId(null);

      setAddressForm({
        contact_person_name: '',
        email: '',
        address_type: '',
        address: '',
        city: '',
        zip: '',
        phone: '',
        state: '',
        country: ''
      });

      fetchAddresses();
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong');
    }
  };



  const deleteAddress = async (id: number) => {
    if (!window.confirm('Delete this address?')) return;

    try {
      const formData = new FormData();
      formData.append('programType', 'deleteShippingAddress');
      formData.append('authToken', authToken || '');
      formData.append('id', String(id));

      const res = await fetch(`${BASE_URL}/users/user`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (!result?.success) {
        toast.error(result?.message || 'Delete failed');
        return;
      }

      toast.success('Address deleted');
      fetchAddresses();
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong');
    }
  };

  const fetchShippingMethods = async () => {
    try {
      const formData = new FormData();
      formData.append('programType', 'getShippingMethod');
      formData.append('authToken', authToken || '');

      const res = await fetch(`${BASE_URL}/ecom/category`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();

      if (result?.success && Array.isArray(result.data)) {
        const mapped = result.data.map((m: any) => ({
          id: Number(m.id),
          title: m.title,
          cost: Number(m.cost),
          duration: m.duration
        }));

        setShippingMethods(mapped);
        setSelectedShippingMethod(mapped[0]?.id || null); // ✅ default select first
      }
    } catch (err) {
      console.error('Shipping method fetch error:', err);
    }
  };




  /* ================= INIT ================= */

  useEffect(() => {
    if (!authToken) {
      navigate('/login');
      return;
    }

    fetchCartDetails();
    fetchAddresses();
    fetchShippingMethods();
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const authToken = localStorage.getItem("authToken") || "Guest";

        const formData = new FormData();
        formData.append("programType", "getUserProfileDetails");
        formData.append("authToken", authToken);

        const res = await fetch(`${BASE_URL}/users/user`, {
          method: "POST",
          headers: {
            Authorization: "Bearer kasejfksjdhfywterjwefbdskgfhsdfjh",
          },
          body: formData,
        });

        const result = await res.json();
        console.log("CHECKOUT PROFILE:", result);

        if (result?.success && Array.isArray(result.data) && result.data.length > 0) {
          const user = result.data[0];
          setProfile(user);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    fetchProfile();
  }, []);

  /* ================= PLACE ORDER ================= */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAddress) {
      toast.error('Please select shipping address');
      return;
    }

    if (!selectedShippingMethod) {
      toast.error('Please select shipping method');
      return;
    }

    const method = shippingMethods.find(
      m => m.id === selectedShippingMethod
    );

    try {
      setPlacingOrder(true);

      const formData = new FormData();
      formData.append('programType', 'submitOrder');
      formData.append('authToken', authToken || '');
      formData.append('shippingAddress', String(selectedAddress));

      // ✅ BACKEND EXPECTS THESE NAMES
      formData.append('shippingMethod', String(selectedShippingMethod));
      formData.append('shippingAmount', String(method?.cost || 0));

      const res = await fetch(`${BASE_URL}/ecom/order`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();
      console.log('ORDER RESPONSE:', result);

      if (!result?.success) {
        toast.error(result?.message || 'Order failed');
        return;
      }

      toast.success('Order placed successfully 🎉');

      // ✅ SYNC CART FROM BACKEND
      await refreshCart();

      navigate('/order-success', {
        state: { orderId: result.order_id },
        replace: true
      });

      setTimeout(() => {
        window.location.reload();
      }, 0);

    } catch (err) {
      console.error(err);
      toast.error('Something went wrong');
    } finally {
      setPlacingOrder(false);
    }
  };



  /* ================= TOTALS ================= */

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.finalPrice * item.quantity,
    0
  );

  const selectedMethod = shippingMethods.find(
    m => m.id === selectedShippingMethod
  );

  const deliveryCharge = selectedMethod?.cost || 0;

  const grandTotal = subtotal + deliveryCharge;

  /* ================= LOADER ================= */

  if (isPageLoading) {
    return (
      <DiamondLoader
        belowHeader
        label="Secure Checkout"
        text="Preparing your order…"
      />
    );
  }

  /* ================= UI ================= */

  return (
    <Box sx={{ py: 6, bgcolor: 'grey.50', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h3" align="center" mb={4}>
          Checkout
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={4}>

            {/* LEFT – ADDRESS */}
            <Grid item xs={12} md={7}>
              <Card>
                <CardContent>
                  <Typography fontWeight={700} mb={2}>
                    Shipping Address
                  </Typography>

                  <Button size="small" onClick={openAddAddress} sx={{ mb: 2 }}>
                    + Add New Address
                  </Button>
                  {showAddressForm && (
                    <Card sx={{ p: 3, mt: 3 }}>
                      <Typography fontWeight={700} mb={2}>
                        {isEditing ? 'Edit Address' : 'Add Address'}
                      </Typography>
                      {Object.entries(addressForm).map(([key, value]) => {
                        if (key === "address_type") {
                          return (
                            <Box key={key} sx={{ mb: 2 }}>
                              <Typography fontWeight={600} mb={1}>
                                Address Type
                              </Typography>

                              <RadioGroup
                                row
                                value={addressForm.address_type}
                                onChange={(e) =>
                                  setAddressForm((prev) => ({
                                    ...prev,
                                    address_type: e.target.value
                                  }))
                                }
                              >
                                <FormControlLabel value="Home" control={<Radio />} label="Home" />
                                <FormControlLabel value="Work" control={<Radio />} label="Work" />
                                <FormControlLabel value="Other" control={<Radio />} label="Other" />
                              </RadioGroup>
                            </Box>
                          );
                        }

                        return (
                          <TextField
                            key={key}
                            label={key.replace(/_/g, " ").toUpperCase()}
                            fullWidth
                            value={value}
                            onChange={(e) =>
                              setAddressForm((prev) => ({
                                ...prev,
                                [key]: e.target.value
                              }))
                            }
                            sx={{ mb: 2 }}
                          />
                        );
                      })}

                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button variant="contained" onClick={saveAddress}>
                          Save
                        </Button>
                        <Button onClick={() => setShowAddressForm(false)}>
                          Cancel
                        </Button>
                      </Box>
                    </Card>
                  )}


                  <RadioGroup
                    value={selectedAddress}
                    onChange={e => setSelectedAddress(Number(e.target.value))}
                  >
                    {addresses.map(addr => (
                      <Box
                        key={addr.id}
                        sx={{
                          border: '1px solid #ddd',
                          borderRadius: 2,
                          p: 2,
                          mb: 1
                        }}
                      >
                        <FormControlLabel
                          value={addr.id}
                          control={<Radio />}
                          label={
                            <Box>
                              <Typography fontWeight={600}>
                                {addr.contact_person_name}
                              </Typography>
                              <Typography variant="body2">
                                {addr.address}, {addr.city}, {addr.state} - {addr.zip}
                              </Typography>
                              <Typography variant="body2">
                                {addr.phone}
                              </Typography>
                            </Box>
                          }
                        />

                        <Box sx={{ mt: 1 }}>
                          <Button size="small" onClick={() => editAddress(addr)}>
                            Edit
                          </Button>
                          <Button
                            size="small"
                            color="error"
                            onClick={() => deleteAddress(addr.id)}
                          >
                            Delete
                          </Button>
                        </Box>
                      </Box>
                    ))}
                  </RadioGroup>


                </CardContent>
              </Card>
              <Card sx={{ mt: 3 }}>
                <CardContent>
                  <Typography fontWeight={700} mb={2}>
                    Shipping Method
                  </Typography>

                  <RadioGroup
                    value={selectedShippingMethod}
                    onChange={e => setSelectedShippingMethod(Number(e.target.value))}
                  >
                    {shippingMethods.map(method => (
                      <Box
                        key={method.id}
                        sx={{
                          border: '1px solid #ddd',
                          borderRadius: 2,
                          p: 2,
                          mb: 1
                        }}
                      >
                        <FormControlLabel
                          value={method.id}
                          control={<Radio />}
                          label={
                            <Box>
                              <Typography fontWeight={600}>
                                {method.title}
                              </Typography>
                              <Typography variant="body2">
                                Delivery: {method.duration}
                              </Typography>
                              <Typography variant="body2" color="primary">
                                ₹{method.cost}
                              </Typography>
                            </Box>
                          }
                        />
                      </Box>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>

            </Grid>

            {/* RIGHT – SUMMARY */}
            <Grid item xs={12} md={5}>
              <Card>
                <CardContent>
                  <Typography fontWeight={700}>Order Summary</Typography>

                  <Divider sx={{ my: 2 }} />

                  {cartItems.map(item => (
                    <Box key={item.id} sx={{ mb: 1 }}>
                      <Typography fontWeight={600}>
                        {item.productName} × {item.quantity}
                      </Typography>

                      <Typography variant="body2">
                        ₹{(item.finalPrice * item.quantity).toLocaleString()}
                      </Typography>
                    </Box>
                  ))}

                  <Divider sx={{ my: 2 }} />

                  {/* Subtotal */}
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography>Subtotal</Typography>
                    <Typography>₹{subtotal.toLocaleString()}</Typography>
                  </Box>

                  {/* Delivery Charge */}
                  {deliveryCharge > 0 && (
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Typography>Delivery Charges</Typography>
                      <Typography>₹{deliveryCharge.toLocaleString()}</Typography>
                    </Box>
                  )}

                  <Divider sx={{ my: 2 }} />

                  {/* Grand Total */}
                  <Box display="flex" justifyContent="space-between">
                    <Typography fontWeight={700}>Grand Total</Typography>
                    <Typography fontWeight={700} color="primary">
                      ₹{grandTotal.toLocaleString()}
                    </Typography>
                  </Box>

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{ mt: 3 }}
                    disabled={placingOrder}
                  >
                    {placingOrder ? 'Placing Order…' : 'Place Order'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>

          </Grid>

        </form>

      </Container>

    </Box>

  );

};


// 6. ORDER SUCCESS PAGE
const OrderSuccessPage: React.FC = () => {
  useEffect(() => {
    // 🔥 SAFETY NET: refresh cart state on success page
    const authToken = localStorage.getItem('authToken') || 'Guest'
    if (!authToken) return;

    // optional: re-fetch cart to sync with backend
    fetch(`${BASE_URL}/ecom/order`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
      },
      body: (() => {
        const fd = new FormData();
        fd.append('programType', 'getCartDetails');
        fd.append('authToken', authToken);
        return fd;
      })()
    });
  }, []);

  return (
    <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
      <Avatar
        sx={{
          width: 80,
          height: 80,
          bgcolor: 'success.light',
          color: 'success.main',
          mx: 'auto',
          mb: 3
        }}
      >
        <Check size={40} />
      </Avatar>

      <Typography
        variant="h3"
        gutterBottom
        sx={{ fontSize: { xs: '2rem', md: '3.75rem' } }}
      >
        Order Confirmed!
      </Typography>

      <Typography color="text.secondary" paragraph>
        Thank you for choosing Meenakshi Jewels. Your order has been placed successfully and will be shipped soon.
      </Typography>

      <Stack spacing={2} sx={{ mt: 4 }}>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          size="large"
        >
          Continue Shopping
        </Button>

        <Button
          component={RouterLink}
          to="/orders"
          size="small"
        >
          View All Orders
        </Button>
      </Stack>
    </Container>
  );
};



// --- MAIN APP COMPONENT ---




const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const AppLayout: React.FC<{
  cartCount: number;
  children: React.ReactNode;
}> = ({ cartCount, children }) => {
  const location = useLocation();

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/sign-up';

  const hideTrustBanner =
    location.pathname === '/login' ||
    location.pathname === '/sign-up' ||
    location.pathname === '/profile' ||
    location.pathname === '/cart' ||
    location.pathname === '/checkout' ||
    location.pathname === '/order-success' ||
    location.pathname === '/orders' ||
    location.pathname === '/rudraksha-calculator' ||
    location.pathname === '/gemstone-recommendation' ||
    location.pathname === '/wishlist' ||
    location.pathname === '/bracelet-recommendation' ||
    location.pathname === '/carat-ratti' ||
    location.pathname.startsWith('/track-order/') ||
    location.pathname.startsWith('/invoice/') ||
    location.pathname.startsWith('/orders/')
  // location.pathname.startsWith('/product/');



  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* HEADER */}
      {!isAuthPage && <Header cartCount={cartCount} />}

      {/* MAIN */}
      <Box
        component="main"
        sx={{ flexGrow: 1, pt: isAuthPage ? 0 : { xs: 7, md: 17 } }}
      >
        {children}
      </Box>

      {/* TRUST BANNER (hidden ONLY on profile/login/signup) */}
      {!hideTrustBanner && <TrustBanner />}



      {/* FOOTER (always except auth pages) */}
      {!isAuthPage && <Footer />}
    </Box>
  );
};



const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [loadingCart, setLoadingCart] = useState(false);


  /* ================= FETCH CART ================= */
  const fetchCart = async () => {
    setLoadingCart(true);

    try {
      const res = await getCartDetailsApi();

      if (res?.success && Array.isArray(res.data)) {
        const mapped = res.data.map((item: any) => ({
          id: Number(item.id),                  // cart row id
          productId: Number(item.product_id),   // product id
          productName: item.name,               // ✅ from API
          category: item.product_type || 'Product',
          price: Number(item.price),
          discount: Number(item.discount || 0),
          finalPrice:
            Number(item.price) - Number(item.discount || 0),
          quantity: Number(item.quantity),
          tax: Number(item.tax || 0),
          tax_model: item.tax_model || 'include',
          image: item.thumbnail
            ? `https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/${item.thumbnail}`
            : '',
        }));

        setCartItems(mapped);
      }
    } catch (err) {
      console.error('❌ Cart fetch failed:', err);
    } finally {
      setLoadingCart(false);
    }
  };


  const updateQty = async (productId: number, qty: number) => {
    // ✅ Optimistic update (NO loader)
    setCartItems(prev =>
      prev.map(item =>
        Number(item.productId) === productId
          ? { ...item, quantity: qty }
          : item
      )
    );

    try {
      await updateCartQtyApi(productId, qty);
    } catch (err) {
      console.error('Qty update failed', err);
      // optional: rollback logic
    }
  };




  const handleAddToCart = async (product: { id: number; qty?: number }) => {
    try {
      const authToken = localStorage.getItem('authToken') || 'Guest';

      if (!authToken) {
        toast.error('Please login to add items to cart');
        return;
      }

      const quantity = product.qty ?? 1; // ✅ FALLBACK

      const res = await addToCartApi(Number(product.id), quantity);

      if (res?.success) {
        toast.success(`Added ${quantity} item(s) to cart 🛒`);
        fetchCart(); // ✅ sync from backend
      } else {
        toast.error(res?.message || 'Failed to add item');
      }
    } catch (err) {
      console.error('❌ Add to cart error:', err);
      toast.error('Server error while adding to cart');
    }
  };






  /* ================= LOAD CART ON APP START ================= */
  useEffect(() => {
    if (!localStorage.getItem('authToken')) return;
    fetchCart();
  }, []); // load cart ON APP START


  const removeFromCart = async (cartId: number) => {
    // ✅ optimistic UI update


    try {
      const res = await removeFromCartApi(cartId);

      if (!res?.success) {
        toast.error(res?.message || 'Failed to remove item');
        fetchCart(); // rollback ONLY on failure
      } else {
        toast.success('Item removed from cart 🗑️');
        setCartItems(prev => prev.filter(item => item.id !== cartId));
      }
    } catch (err) {
      console.error('Remove cart error:', err);
      toast.error('Something went wrong');
      fetchCart(); // rollback ONLY on error
    }
  };

  useEffect(() => {
    initAuthToken();
  }, []);








  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <ScrollToTop />
        <ToastContainer position="top-center" autoClose={3000} />
        <AppLayout cartCount={cartCount}>
          <Routes>
            <Route path="/sign-up" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/orders" element={<AllOrders />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/track-order/:orderId" element={<TrackOrder />} />
            <Route path="/orders/:orderId" element={<OrderHistory />} />
            <Route path="/blogs-overview/:id" element={<BlogsOverview />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/return" element={<ReturnExchange />} />
            <Route path="/invoice/:orderId" element={<InvoicePage />} />
            <Route path="/jewelry-care" element={<JewelleryCare />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/all-blogs" element={<AllBlogs />} />
            <Route path="/rudraksha-calculator" element={<RudrakshaCalculator />} />
            <Route path="/gemstone-recommendation" element={<GemstoneRecommendation />} />
            <Route path="/bracelet-recommendation" element={<BraceletRecommendation />} />
            <Route path="/carat-ratti" element={<CaratRatti />} />
            <Route
              path="/wishlist"
              element={<Wishlist addToCart={handleAddToCart} />}
            />

            <Route
              path="/product/:productId"
              element={<ProductOverview addToCart={handleAddToCart} />}
            />
            <Route path='/profile' element={<MyProfile />} />


            <Route
              path="/"
              element={
                <HomePage
                  addToCart={handleAddToCart}
                  onQuickView={setQuickViewProduct}
                />
              }
            />

            <Route
              path="/category/:slug"
              element={
                <CategoryPage
                  addToCart={handleAddToCart}
                  onQuickView={setQuickViewProduct}
                />
              }
            />

            <Route
              path="/product/:id"
              element={
                <ProductPage
                  addToCart={handleAddToCart}
                  onQuickView={setQuickViewProduct}
                />
              }
            />

            <Route
              path="/cart"
              element={
                <CartPage
                  cartItems={cartItems}
                  loadingCart={loadingCart}
                  updateQty={updateQty}
                  removeItem={removeFromCart}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <CheckoutPage
                  cartItems={cartItems}
                  refreshCart={fetchCart}   // ✅ ADD THIS
                />
              }
            />


            <Route path="/order-success" element={<OrderSuccessPage />} />

          </Routes>
        </AppLayout>

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          removeFromCart={removeFromCart}
        />

        <QuickViewModal
          product={quickViewProduct ? { ...quickViewProduct, id: Number(quickViewProduct.id) } : null}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          addToCart={handleAddToCart}
          cartItems={cartItems}
          wishlistItems={wishlistItems.map(item => ({ productId: Number(item.id) }))}
        />

      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;


