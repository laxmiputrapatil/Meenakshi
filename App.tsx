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
import Pages from './components/Pages';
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
import CategoryProductCard from './components/CatgeoryProductCard';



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

const FilterSidebar = ({
  tempFilters,
  tempSubCategories,
  handleInputChange,
  handleInputMouseDown,
  handleInputBlur,
  toggleFilterArray,
  clearFilters,
  applyFilters,
  categories,
  subCategories,
  subCategoryOpen,
  setSubCategoryOpen,
  filterOptions,
  activeFilters
}) => (
  <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    {/* Scrollable Filter Content */}
    <Box
      sx={{
        flex: 1,
        overflowY: 'auto',
        '&::-webkit-scrollbar': { width: '5px' },
        '&::-webkit-scrollbar-track': { background: 'transparent' },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: 'rgba(0,0,0,0.1)',
          borderRadius: '0px'
        },
        '&::-webkit-scrollbar-thumb:hover': {
          backgroundColor: 'rgba(0,0,0,0.2)'
        }
      }}
    >
      <Paper
        elevation={0}
        sx={{
          borderRadius: 0,
          border: 'none',
          bgcolor: 'background.paper',
        }}
      >
        {/* Header with Clear button only (Apply button moved to bottom) */}
        <Box
          sx={{
            p: 2.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
            bgcolor: 'grey.50'
          }}
        >
          <Stack direction="row" alignItems="center" justifyContent="space-between">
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
        </Box>

        <Box sx={{ p: 2.5 }}>
          {/* SEARCH */}
          <TextField
            fullWidth
            size="small"
            name="searchTerm"
            value={tempFilters.searchTerm}
            onChange={handleInputChange}
            onMouseDown={handleInputMouseDown}
            onBlur={handleInputBlur}
            placeholder="Search..."
            sx={{ mb: 4 }}
          />

          {/* PRICE */}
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
              onMouseDown={handleInputMouseDown}
              onBlur={handleInputBlur}
              fullWidth
            />
            <TextField
              size="small"
              name="max"
              placeholder="Max"
              type="number"
              value={tempFilters.max}
              onChange={handleInputChange}
              onMouseDown={handleInputMouseDown}
              onBlur={handleInputBlur}
              fullWidth
            />
          </Stack>

          {/* CARAT */}
          <Typography variant="overline" fontWeight={700}>
            Carat Weight
          </Typography>
          <Stack direction="row" spacing={1} mb={4}>
            <TextField
              size="small"
              name="carat_min"
              placeholder="0.0"
              type="number"
              value={tempFilters.carat_min}
              onChange={handleInputChange}
              onMouseDown={handleInputMouseDown}
              onBlur={handleInputBlur}
              fullWidth
            />
            <TextField
              size="small"
              name="carat_max"
              placeholder="5.0"
              type="number"
              value={tempFilters.carat_max}
              onChange={handleInputChange}
              onMouseDown={handleInputMouseDown}
              onBlur={handleInputBlur}
              fullWidth
            />
          </Stack>

          {/* RATTI */}
          <Typography variant="overline" fontWeight={700}>
            Ratti
          </Typography>
          <Stack direction="row" spacing={1} mb={4}>
            <TextField
              size="small"
              name="ratti_min"
              placeholder="Min"
              type="number"
              inputProps={{ step: "0.01" }}
              value={tempFilters.ratti_min}
              onChange={handleInputChange}
              onMouseDown={handleInputMouseDown}
              onBlur={handleInputBlur}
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
              onMouseDown={handleInputMouseDown}
              onBlur={handleInputBlur}
              fullWidth
            />
          </Stack>
        </Box>

        <Divider />

        {/* CATEGORY - FIXED: Use category IDs instead of names */}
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
                      checked={tempFilters.category.includes(String(cat.id))}
                      onChange={() =>
                        toggleFilterArray('category', String(cat.id))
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

        {/* SUB CATEGORY - FIXED: Use subcategory IDs instead of slugs */}
        {/* SUB CATEGORY */}
        <Accordion
          expanded={subCategoryOpen}
          onChange={(_, expanded) => {
            if (!tempFilters.category.length && !activeFilters.category.length) return;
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
              {tempSubCategories
                .filter(sub => String(sub.parent_id) === String(tempFilters.category[0]))
                .map(sub => (
                  <FormControlLabel
                    key={sub.id}
                    control={
                      <Checkbox
                        size="small"
                        checked={tempFilters.subCategory.includes(String(sub.id))}
                        onChange={() => toggleFilterArray('subCategory', String(sub.id))}
                      />
                    }
                    label={sub.name}
                  />
                ))}
            </Stack>
          </AccordionDetails>
        </Accordion>

        <Divider />

        {/* SUB SUB CATEGORY — only show if any sub-sub exists for selected parent subs */}
        {(() => {
          const selectedParentIds = tempFilters.subCategory.filter(id =>
            String(tempSubCategories.find(s => String(s.id) === id)?.parent_id) === String(tempFilters.category[0])
          );

          const subSubList = tempSubCategories.filter(s =>
            selectedParentIds.includes(String(s.parent_id))
          );

          if (subSubList.length === 0) return null;

          return (
            <>
              <Accordion defaultExpanded disableGutters elevation={0}>
                <AccordionSummary expandIcon="▼">
                  <Typography fontWeight={700}>SUB SUB CATEGORY</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={0.5}>
                    {subSubList.map(sub => (
                      <FormControlLabel
                        key={sub.id}
                        control={
                          <Checkbox
                            size="small"
                            checked={tempFilters.subCategory.includes(String(sub.id))}
                            onChange={() => toggleFilterArray('subCategory', String(sub.id))}
                          />
                        }
                        label={sub.name}
                      />
                    ))}
                  </Stack>
                </AccordionDetails>
              </Accordion>
              <Divider />
            </>
          );
        })()}



        <Divider />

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
      </Paper>
    </Box>

    {/* Sticky Footer with Apply Button */}
    <Box
      sx={{
        position: 'sticky',
        bottom: 0,
        p: 2.5,
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
        zIndex: 1
      }}
    >
      <Button
        fullWidth
        variant="contained"
        onClick={applyFilters}
        sx={{
          borderRadius: 2,
          textTransform: 'none',
          fontWeight: 600,
          py: 1.5
        }}
      >
        Apply Filters
      </Button>
    </Box>
  </Box>
);
// 2. CATEGORY PAGE
// 2. CATEGORY PAGE
// 2. CATEGORY PAGE
// 2. CATEGORY PAGE
const CategoryPage: React.FC<{
  addToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
}> = ({ addToCart, onQuickView }) => {
  const { slug, subSlug } = useParams<{ slug: string; subSlug?: string }>();
  const [searchParams] = useSearchParams();
  const subFromUrl = searchParams.get('sub');

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // ================= REFS =================
  const initialLoadDone = useRef(false);
  const isFetchingRef = useRef(false);
  const isFilterInteractionRef = useRef(false);
  const pendingFetchRef = useRef(false);
  const navigate = useNavigate();

  // ================= STATE =================
  const [selectedNavItem, setSelectedNavItem] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categoryInfo, setCategoryInfo] = useState<any>(null);
  const [subCategories, setSubCategories] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);
  const [productsLoading, setProductsLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [subCategoryOpen, setSubCategoryOpen] = useState(false);
  const [navItems, setNavItems] = useState<any[]>([]);
  const [title, setTitle] = useState('Collection');
  const [tempSubCategories, setTempSubCategories] = useState<any[]>([]);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const filtersReadyRef = useRef(false);


  // Filter sidebar state
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Temporary filter state - Now storing IDs instead of names
  const [tempFilters, setTempFilters] = useState({
    category: [] as string[], // Store category IDs
    subCategory: [] as string[], // Store subcategory IDs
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

  // Active filters - Now storing IDs instead of names
  const [activeFilters, setActiveFilters] = useState({
    category: [] as string[], // Store category IDs
    subCategory: [] as string[], // Store subcategory IDs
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

  const BASE_URL = 'https://devpanel.online/meenakshi-jewels/api';
  const PRODUCT_IMAGE_BASE =
    'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';
  const CATEGORY_IMAGE_BASE =
    "https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/category/";
  const DUMMY_IMAGE =
    "https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png";

  // Helper function to get category name from ID
  const getCategoryNameById = (categoryId: string) => {
    const category = categories.find(c => String(c.id) === categoryId);
    return category?.name || '';
  };

  // Helper function to get subcategory name from ID
  const getSubCategoryNameById = (subCategoryId: string) => {
    const subCategory = subCategories.find(s => String(s.id) === subCategoryId);
    return subCategory?.name || '';
  };

  /* ================= FILTER HANDLERS ================= */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    e.stopPropagation();
    const { name, value } = e.target;
    setTempFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleInputMouseDown = (e: React.MouseEvent<HTMLInputElement>) => {
    e.stopPropagation();
    isFilterInteractionRef.current = true;
  };

  const getSelectedSubCategorySlug = () => {
    if (activeFilters.subCategory.length === 0) return '';

    const selectedId = activeFilters.subCategory[0];
    const found = subCategories.find(s => String(s.id) === selectedId);
    return found?.slug || '';
  };

  const handleInputBlur = () => {
    setTimeout(() => {
      isFilterInteractionRef.current = false;
    }, 100);
  };

  const toggleFilterArray = (key: keyof typeof tempFilters, value: string) => {
    isFilterInteractionRef.current = true;

    setTempFilters(prev => {
      const prevArr = prev[key] as string[];
      let newArr = [...prevArr];

      // ✅ Use tempSubCategories instead of subCategories
      const selected = tempSubCategories.find(s => String(s.id) === value);

      if (!newArr.includes(value)) {
        newArr.push(value);

        if (selected?.parent_id && selected.parent_id !== "0") {
          const parentId = String(selected.parent_id);

          // ✅ Check in tempSubCategories
          const isParentSubCategory = tempSubCategories.some(
            s => String(s.id) === parentId
          );

          if (isParentSubCategory && !newArr.includes(parentId)) {
            newArr.push(parentId);
          }
        }
      } else {
        newArr = newArr.filter(v => v !== value);

        // ✅ Remove children using tempSubCategories
        const children = tempSubCategories.filter(s => String(s.parent_id) === value);
        children.forEach(child => {
          newArr = newArr.filter(v => v !== String(child.id));
        });
      }

      console.log("🧪 NEW ARRAY:", newArr);

      return { ...prev, [key]: newArr };
    });

    setTimeout(() => {
      isFilterInteractionRef.current = false;
    }, 100);
  };

  const clearFilters = () => {
    isFilterInteractionRef.current = true;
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
    setTimeout(() => {
      isFilterInteractionRef.current = false;
    }, 100);
  };

  const applyFilters = () => {
    console.log("🟡 TEMP FILTERS:", tempFilters);
    isFilterInteractionRef.current = true;
    setActiveFilters(tempFilters);
    // setCurrentPage(1);
    // setProducts([]);
    // setAllProducts([]);
    // setHasMore(true);
    setIsFilterOpen(false);
    isFilterInteractionRef.current = false;
  };

  const handleFilterOpen = () => {
    setIsFilterOpen(true);
  };

  const handleFilterClose = () => {
    setIsFilterOpen(false);
  };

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

            // CRITICAL FIX: Set the category filter with ID instead of name
            const categoryId = String(cat.id);

            // Update both temp and active filters with ID
            setTempFilters(prev => ({
              ...prev,
              category: [categoryId],
            }));

            setActiveFilters(prev => ({
              ...prev,
              category: [categoryId],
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

  /* ================= FETCH SUB CATEGORIES ================= */
  /* ================= FETCH SUB CATEGORIES ================= */
  /* ================= FETCH SUB CATEGORIES ================= */
  /* ================= FETCH SUB CATEGORIES ================= */
  useEffect(() => {
    const fetchSubCategories = async () => {
      if (activeFilters.category.length === 0) {
        setSubCategories([]);
        return;
      }

      // 🔥 CRITICAL: If categories haven't loaded yet, bail — 
      // this effect will re-run when categories populates
      if (categories.length === 0) {
        setLoadingSubCategories(false);
        return;
      }

      setLoadingSubCategories(true);

      try {
        const allSubs: any[] = [];

        for (const catId of activeFilters.category) {
          const cat = categories.find(c => String(c.id) === catId);
          if (!cat?.id) continue;

          const res = await getSubAndSubSubCategory(cat.id);

          if (res?.success === true && Array.isArray(res?.data?.category?.subCategories)) {
            const topLevelSubs = res.data.category.subCategories;
            allSubs.push(...topLevelSubs);
            for (const sub of topLevelSubs) {
              if (Array.isArray(sub.subCategories) && sub.subCategories.length > 0) {
                allSubs.push(...sub.subCategories);
              }
            }
          }
        }

        const uniqueSubs = Array.from(new Map(allSubs.map(s => [s.id, s])).values());
        setSubCategories(uniqueSubs);
      } catch (err) {
        console.error('❌ Sub category fetch error:', err);
        setSubCategories([]);
      } finally {
        setLoadingSubCategories(false);
      }
    };

    fetchSubCategories();
  }, [activeFilters.category, categories]); // ✅ already has categories in deps

  useEffect(() => {
    const fetchTempSubCategories = async () => {
      if (tempFilters.category.length === 0) {
        setTempSubCategories([]);
        return;
      }

      try {
        const allSubs: any[] = [];

        for (const catId of tempFilters.category) {
          const cat = categories.find(c => String(c.id) === catId);
          if (!cat?.id) continue;

          const res = await getSubAndSubSubCategory(cat.id);

          if (
            res?.success === true &&
            Array.isArray(res?.data?.category?.subCategories)
          ) {
            const topLevelSubs = res.data.category.subCategories;
            allSubs.push(...topLevelSubs);

            for (const sub of topLevelSubs) {
              if (Array.isArray(sub.subCategories) && sub.subCategories.length > 0) {
                allSubs.push(...sub.subCategories);
              }
            }
          }
        }

        const uniqueSubs = Array.from(
          new Map(allSubs.map(s => [s.id, s])).values()
        );

        setTempSubCategories(uniqueSubs);
      } catch (err) {
        console.error('❌ Temp sub category fetch error:', err);
        setTempSubCategories([]);
      }
    };

    fetchTempSubCategories();
  }, [tempFilters.category, categories]);

  /* ================= FETCH PRODUCTS WITH BACKEND FILTERING ================= */
  // ================= FETCH PRODUCTS =================
  const fetchProducts = async (
    page: number = 1,
    append: boolean = false,
    filtersOverride?: typeof activeFilters  // 🔥 Accept filters as param
  ) => {
    if (!categoryInfo?.id) return;
    if (isFetchingRef.current) return;

    const filters = filtersOverride ?? activeFilters; // 🔥 Use passed filters, not closure

    isFetchingRef.current = true;
    if (page === 1) setProductsLoading(true);
    else setLoadingMore(true);

    try {
      const filtersToSend: any = {};

      if (filters.category?.length > 0) {
        filtersToSend.category = filters.category;
      } else if (categoryInfo?.id) {
        filtersToSend.category = [String(categoryInfo.id)];
      }

      if (filters.min) filtersToSend.min = filters.min;
      if (filters.max) filtersToSend.max = filters.max;
      if (filters.carat_min) filtersToSend.carat_min = filters.carat_min;
      if (filters.carat_max) filtersToSend.carat_max = filters.carat_max;
      if (filters.ratti_min) filtersToSend.ratti_min = filters.ratti_min;
      if (filters.ratti_max) filtersToSend.ratti_max = filters.ratti_max;
      if (filters.searchTerm) filtersToSend.searchTerm = filters.searchTerm;

      if (filters.subCategory?.length > 0) {
        const subIds: string[] = [];
        const subSubIds: string[] = [];

        filters.subCategory.forEach(id => {
          const item = subCategories.find(s => String(s.id) === id)
            || tempSubCategories.find(s => String(s.id) === id);

          if (!item) { subIds.push(id); return; }

          const parentIsRootCategory = filters.category.includes(String(item.parent_id));
          if (parentIsRootCategory) subIds.push(id);
          else subSubIds.push(id);
        });

        if (subIds.length > 0) filtersToSend.sub_category_id = subIds;
        if (subSubIds.length > 0) filtersToSend.sub_sub_category_id = subSubIds;
      }

      if (filters.brand?.length) filtersToSend.brand = filters.brand;
      if (filters.clarity?.length) filtersToSend.clarity = filters.clarity;
      if (filters.color_grade?.length) filtersToSend.color_grade = filters.color_grade;
      if (filters.cut?.length) filtersToSend.cut = filters.cut;
      if (filters.shape?.length) filtersToSend.shape = filters.shape;
      if (filters.origin?.length) filtersToSend.origin = filters.origin;
      if (filters.certification?.length) filtersToSend.certification = filters.certification;
      if (filters.treatment?.length) filtersToSend.treatment = filters.treatment;
      if (filters.hardness?.length) filtersToSend.hardness = filters.hardness;
      if (filters.refractive_index?.length) filtersToSend.refractive_index = filters.refractive_index;

      const res = await getProductDetails(page, filtersToSend);
      const apiData = res?.data;

      if (!apiData?.success || !Array.isArray(apiData.data)) {
        if (!append) setProducts([]);
        setHasMore(false);
        return;
      }

      const receivedCount = apiData.data.length;
      setHasMore(receivedCount === 12);

      const newProducts: Product[] = apiData.data.map((item: any) => {
        const images = item.images ? JSON.parse(item.images) : [];
        return {
          id: String(item.id),
          name: item.name,
          slug: item.slug,
          price: Number(item.unit_price),
          originalPrice: Number(item.unit_price),
          image: item.thumbnail
            ? `${PRODUCT_IMAGE_BASE}${item.thumbnail}`
            : images[0]?.image_name ? `${PRODUCT_IMAGE_BASE}${images[0].image_name}` : DUMMY_IMAGE,
          hoverImage: images[1]?.image_name
            ? `${PRODUCT_IMAGE_BASE}${images[1].image_name}` : DUMMY_IMAGE,
          category: item.categoryName || '',
          subCategory: item.subCategoryName || '',
          brand: item.brandName?.toLowerCase().trim() || '',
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

      if (append) {
        setAllProducts(prev => [...prev, ...newProducts]);
        setProducts(prev => [...prev, ...newProducts]);
      } else {
        setAllProducts(newProducts);
        setProducts(newProducts);
      }
    } catch (err) {
      console.error('❌ Product fetch error:', err);
      if (!append) setProducts([]);
      setHasMore(false);
    }
    finally {
      if (page === 1) {
        setProductsLoading(false);
        setHasLoadedOnce(true); // ✅ mark first load done
      } else {
        setLoadingMore(false);
      }
      isFetchingRef.current = false;
    }
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchProducts(nextPage, true, activeFilters); // 🔥 Pass current filters
  };

  // ================= INITIAL FETCH =================
  // useEffect(() => {
  //   if (!categoryInfo?.id) return;
  //   if (initialLoadDone.current) return;

  //   const slugToMatch = subFromUrl || subSlug;
  //   if (slugToMatch && subCategories.length === 0) return;
  //   if (slugToMatch && activeFilters.subCategory.length === 0) return;

  //   initialLoadDone.current = true;
  //   filtersReadyRef.current = false; 

  //   setCurrentPage(1);
  //   setProducts([]);
  //   setAllProducts([]);
  //   setHasMore(true);
  //   fetchProducts(1, false);


  //   setTimeout(() => {
  //     filtersReadyRef.current = true;
  //   }, 0);

  // }, [categoryInfo?.id, subCategories, activeFilters.subCategory]);

  // ================= FILTER CHANGE FETCH =================
  // useEffect(() => {
  //   if (!categoryInfo?.id) return;
  //   if (!initialLoadDone.current) return;
  //   if (!filtersReadyRef.current) return; 
  //   if (isFilterInteractionRef.current) return;

  //   if (subFromUrl && activeFilters.subCategory.length === 0) return;

  //   setCurrentPage(1);
  //   setProducts([]);
  //   setAllProducts([]);
  //   setHasMore(true);
  //   fetchProducts(1, false);

  // }, [activeFilters]);

  // ================= SINGLE UNIFIED FETCH EFFECT =================
  // ================= SINGLE UNIFIED FETCH EFFECT =================
  useEffect(() => {
    if (!categoryInfo?.id) return;
    if (!activeFilters.category.length) return;

    // 🔥 KEY FIX: Don't fetch at all while subcategories are still loading
    if (loadingSubCategories) return;

    const slugToMatch = subFromUrl || subSlug;

    // 🔥 KEY FIX: If there's a slug to match, wait until subCategories are
    // loaded AND the subCategory filter is set before fetching
    if (slugToMatch) {
      if (subCategories.length === 0) return;
      if (activeFilters.subCategory.length === 0) return;
    }

    // 🔥 KEY FIX: Track whether subCategories have finished loading at least once.
    // If no slug, we still need subCategories to have settled (not be mid-load)
    // Use a "ready" gate: only proceed if loadingSubCategories is false
    // AND categoryInfo is freshly set (not stale from previous slug)

    const filtersSnapshot = { ...activeFilters };
    pendingFetchRef.current = true;

    const timer = setTimeout(() => {
      if (!pendingFetchRef.current) return;
      pendingFetchRef.current = false;

      setCurrentPage(1);
      setProducts([]);
      setAllProducts([]);
      setHasMore(true);
      fetchProducts(1, false, filtersSnapshot);
    }, 50);

    return () => {
      clearTimeout(timer);
      pendingFetchRef.current = false;
    };

  }, [categoryInfo?.id, activeFilters, subCategories, subFromUrl, subSlug, loadingSubCategories]);

  /* ================= UPDATE NAV ITEMS ================= */
  useEffect(() => {
    if (!categoryInfo) return;
    const items = getNavItemsForCategory(categoryInfo.name);
    setNavItems(items);
  }, [categoryInfo]);

  /* ================= UPDATE SUB CATEGORY OPEN STATE ================= */
  useEffect(() => {
    if (activeFilters.category.length > 0) {
      setSubCategoryOpen(true);
    } else {
      setSubCategoryOpen(false);
    }
  }, [activeFilters.category]);

  /* ================= FETCH FILTER OPTIONS ================= */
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

        if (res?.data?.success) {
          setFilterOptions(res.data.data);
        }
      } catch (err) {
        console.error("Filter fetch error", err);
      }
    };

    fetchFilters();
  }, []);

  /* ================= HANDLE URL SUB CATEGORY PARAM ================= */
  /* ================= HANDLE URL SUB CATEGORY PARAM ================= */
  useEffect(() => {
    if (!subCategories.length) return;

    const slugToMatch = subFromUrl || subSlug;

    if (!slugToMatch) {
      setTempFilters(prev => ({ ...prev, subCategory: [] }));
      setActiveFilters(prev => ({ ...prev, subCategory: [] }));
      setSubCategoryOpen(false);
      return;
    }

    const normalized = slugToMatch.toLowerCase().trim();
    const matchingSub = subCategories.find(
      sub => sub.slug?.toLowerCase() === normalized
    );

    if (!matchingSub) return;

    const subId = String(matchingSub.id);
    const parentId = matchingSub.parent_id ? String(matchingSub.parent_id) : null;

    // Check if this is a sub-sub category (parent is not the root category)
    const rootCategoryId = activeFilters.category[0];
    const isSubSub = parentId && parentId !== rootCategoryId;

    // Build the IDs to store: if sub-sub, include parent ID too
    const idsToSet = isSubSub ? [parentId!, subId] : [subId];

    setTempFilters(prev => {
      const alreadySame = idsToSet.every(id => prev.subCategory.includes(id))
        && prev.subCategory.length === idsToSet.length;
      if (alreadySame) return prev;
      return { ...prev, subCategory: idsToSet };
    });

    setActiveFilters(prev => {
      const alreadySame = idsToSet.every(id => prev.subCategory.includes(id))
        && prev.subCategory.length === idsToSet.length;
      if (alreadySame) return prev;
      return { ...prev, subCategory: idsToSet };
    });

    setSubCategoryOpen(true);

  }, [subFromUrl, subSlug, subCategories]);

  /* ================= RESET ON SLUG CHANGE ================= */
  /* ================= RESET ON SLUG CHANGE ================= */
  useEffect(() => {
    setTempFilters(prev => ({ ...prev, subCategory: [] }));
    setActiveFilters(prev => ({ ...prev, subCategory: [] }));
    initialLoadDone.current = false;
    setCategoryInfo(null);
    setHasLoadedOnce(false);   // 🔥 reset so loader shows
    setProducts([]);
    setAllProducts([]);
    setCategoryLoading(true);  // 🔥 trigger loader on category switch
  }, [slug]);

  const getNavItemsForCategory = (categoryName: string) => {
    const category = categoryName?.toLowerCase();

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
      return Boolean(categoryInfo?.[item.key]);
    });
  };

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
      <Box sx={{ mb: 4 }}>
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

  // Keep FilterSidebar component as you have it (no changes needed)

  /* ================= RENDER ================= */
  // if (categoryLoading) {
  //   return (
  //     <>
  //       <Box
  //         sx={{
  //           height: { xs: 200, md: 300 },
  //           bgcolor: 'grey.100'
  //         }}
  //       />
  //       <DiamondLoader
  //         belowHeader
  //         label="Loading Collection"
  //         text="Fetching category details…"
  //       />
  //     </>
  //   );
  // }

  // if (!categoryInfo) {
  //   return (
  //     <Container sx={{ py: 10, textAlign: 'center' }}>
  //       <Typography variant="h5">Category not found</Typography>
  //       <Button component={RouterLink} to="/" variant="outlined" sx={{ mt: 2 }}>
  //         Go Home
  //       </Button>
  //     </Container>
  //   );
  // }

  return (
    <Box sx={{ minHeight: '100vh', pb: 8 }}>
      {/* TAB NAVIGATION */}
      {navItems.length > 0 && (
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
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

      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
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

        {/* FILTER BUTTON AND RESULTS COUNT - ADD CONDITIONAL TOP MARGIN */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 4,
            pb: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            // Add top margin only when there are no nav items
            ...(navItems.length === 0 && { mt: 4 })
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            {products.length} Results
          </Typography>

          <Button
            variant="outlined"
            size="small" // Changed from default to small
            startIcon={<SlidersHorizontal size={14} />} // Reduced icon size from 18 to 14
            onClick={handleFilterOpen}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 1, // Slightly tighter radius for a smaller button
              px: 1.5, // Reduced horizontal padding from 3 to 1.5
              height: 32, // Fixed height to ensure it stays compact
              fontSize: '0.8125rem' // Slightly smaller font size
            }}
          >
            Filters
          </Button>
        </Box>

        {/* PRODUCT GRID - FULL WIDTH */}
        {categoryLoading || productsLoading || !hasLoadedOnce ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <DiamondLoader
              label="Loading Collection"
              text="Fetching your gemstones..."
            />
          </Box>
        ) : products.length > 0 ? (
          <>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              {products.map(product => (
                <Grid item xs={6} sm={6} md={4} lg={3} key={product.id}>
                  <CategoryProductCard
                    product={product}
                    addToCart={addToCart}
                    onQuickView={onQuickView}
                    onClick={() => navigate(`/product/${product.id}`)}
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
      </Container>

      {/* FILTER DRAWER - Opens from right side */}
      <Drawer
        anchor="right"
        open={isFilterOpen}
        onClose={handleFilterClose}
        ModalProps={{
          disableScrollLock: true
        }}
        PaperProps={{
          sx: {
            width: { xs: '100%', sm: 400 },
            maxWidth: '100%',
            // borderTopLeftRadius: { xs: 0, sm: 16 },
            // borderBottomLeftRadius: { xs: 0, sm: 16 }
          }
        }}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Drawer Header */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper'
            }}
          >
            <Typography variant="h6" fontWeight={700}>
              Filters
            </Typography>
            <IconButton onClick={handleFilterClose}>
              <X size={20} />
            </IconButton>
          </Box>

          {/* Filter Content */}
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            <FilterSidebar
              tempFilters={tempFilters}
              tempSubCategories={tempSubCategories}
              handleInputChange={handleInputChange}
              handleInputMouseDown={handleInputMouseDown}
              handleInputBlur={handleInputBlur}
              toggleFilterArray={toggleFilterArray}
              clearFilters={clearFilters}
              applyFilters={applyFilters}
              categories={categories}
              subCategories={subCategories}
              subCategoryOpen={subCategoryOpen}
              setSubCategoryOpen={setSubCategoryOpen}
              filterOptions={filterOptions}
              activeFilters={activeFilters}
            />
          </Box>
        </Box>
      </Drawer>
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
          sx={{ mb: 4, fontSize: { xs: '1rem', md: '2rem' } }}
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

  // New states for payment
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null); // Store order number for payment
  const razorpayRef = useRef<any>(null); // Store razorpay instance for closing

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
    // Remove +91 prefix from phone number if present
    let phoneNumber = addr.phone || '';
    if (phoneNumber.startsWith('+91')) {
      phoneNumber = phoneNumber.substring(3);
    }

    setAddressForm({
      contact_person_name: addr.contact_person_name || '',
      email: addr.email || '',
      address_type: addr.address_type || '',
      address: addr.address || '',
      city: addr.city || '',
      zip: addr.zip || '',
      phone: phoneNumber, // Store without +91 prefix
      state: addr.state || '',
      country: addr.country || ''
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

        // Update cart items
        cartItems.length = 0;
        cartItems.push(...mapped);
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
      // Validate phone number
      if (addressForm.phone && addressForm.phone.length !== 10) {
        toast.error('Please enter a valid 10-digit mobile number');
        return;
      }

      const formData = new FormData();
      formData.append(
        'programType',
        isEditing ? 'updateShippingAddress' : 'addShippingAddress'
      );
      formData.append('authToken', authToken || '');

      // Process form data with phone number formatting
      Object.entries(addressForm).forEach(([key, value]) => {
        // Add +91 prefix to phone number if it's a valid 10-digit number
        if (key === 'phone' && value && value.length === 10) {
          formData.append(key, `+91${value}`);
        } else {
          formData.append(key, value);
        }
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

      // Reset form with empty phone field (no +91 prefix in form state)
      setAddressForm({
        contact_person_name: '',
        email: '',
        address_type: '',
        address: '',
        city: '',
        zip: '',
        phone: '', // Store without +91 prefix in form state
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
        setSelectedShippingMethod(mapped[0]?.id || null);
      }
    } catch (err) {
      console.error('Shipping method fetch error:', err);
    }
  };

  /* ================= RAZORPAY INTEGRATION ================= */

  const createRazorpayOrder = async () => {
    try {
      const formData = new FormData();
      formData.append('programType', 'createdOrderIdForPayment');
      formData.append('authToken', authToken || '');
      formData.append('amount', String(Math.round(grandTotal * 100))); // Amount in paise
      formData.append('shippingAddress', String(selectedAddress));
      formData.append('shippingMethod', String(selectedShippingMethod));
      formData.append('shippingAmount', String(deliveryCharge));

      for (let pair of formData.entries()) {
        console.log(pair[0] + ": " + pair[1]);
      }

      const res = await fetch(`${BASE_URL}/ecom/payment`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();
      console.log('Create Order Response:', result);

      // Check if response has 'res' field with 'success' value
      if (result?.res !== 'success') {
        throw new Error(result?.message || 'Failed to create Razorpay order');
      }

      // Store order number from response
      if (result.order_number) {
        setOrderNumber(result.order_number);
      }

      // Return the data needed for Razorpay initialization
      return {
        razorpayOrderId: result.rpay_order_id,
        amount: result.amount,
        razorpayKey: result.razorpay_key,
        orderNumber: result.order_number // Also return order number for immediate use
      };
    } catch (error) {
      console.error('Error creating Razorpay order:', error);
      throw error;
    }
  };

  const initializeRazorpay = (orderData: any) => {
    return new Promise((resolve, reject) => {
      const options = {
        key: orderData.razorpayKey,
        amount: orderData.amount,
        currency: "INR",
        name: "Meenakshi Jewels",
        description: "Order Payment",
        order_id: orderData.razorpayOrderId,

        remember_customer: false,

        handler: function (response: any) {
          console.log("⭐⭐ HANDLER TRIGGERED ⭐⭐");
          console.log("✅ Payment Success:", response);

          razorpayRef.current?.close();

          // ✅ Always resolve with clean structure
          resolve({
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature
          });
        },

        modal: {
          ondismiss: function () {
            console.log("⚠️ Payment modal dismissed");

            const cancelResponse = { reason: "cancelled_by_user" };

            // ✅ send proper response
            handlePaymentFailure(
              { message: "Payment cancelled by user" },
              orderData.orderNumber,
              cancelResponse
            );

            // ✅ pass SAME response via reject
            reject({
              message: "Payment cancelled by user",
              response: cancelResponse
            });
          }
        },

        theme: {
          color: "#3399cc"
        }
      };
      console.log("Options being passed to Razorpay:", options);
      const razorpay = new (window as any).Razorpay(options);
      razorpayRef.current = razorpay;

      razorpay.on("payment.failed", async function (failure: any) {
        console.log("❌ Payment Failed:", failure);

        await handlePaymentFailure(
          failure.error,
          orderData.orderNumber,
          failure
        );

        reject(new Error(failure?.error?.description || "Payment failed"));
      });

      razorpay.open();
    });
  };

  const verifyPayment = async (paymentData: any, orderNumberParam: string) => {
    try {
      const formData = new FormData();
      formData.append('programType', 'successPayment');
      formData.append('authToken', authToken || '');
      formData.append('order_number', orderNumberParam);
      formData.append('razorpay_payment_id', paymentData.razorpay_payment_id);
      formData.append('razorpay_signature', paymentData.razorpay_signature);
      formData.append('razorpay_order_id', paymentData.razorpay_order_id);

      console.log('Verifying payment with data:', {
        order_number: orderNumberParam,
        razorpay_payment_id: paymentData.razorpay_payment_id,
        razorpay_signature: paymentData.razorpay_signature,
        razorpay_order_id: paymentData.razorpay_order_id
      });

      const res = await fetch(`${BASE_URL}/ecom/payment`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const result = await res.json();
      console.log('Payment Verification Response:', result);

      if (!result?.success) {
        throw new Error(result?.message || 'Payment verification failed');
      }

      return result;
    } catch (error) {
      console.error('Error verifying payment:', error);
      throw error;
    }
  };

  const handlePaymentFailure = async (
    error: any,
    orderNumberParam: string | null,
    response?: any
  ) => {
    if (!orderNumberParam) return;

    try {
      const formData = new FormData();
      formData.append('programType', 'paymentFailed');
      formData.append('authToken', authToken || '');
      formData.append('order_number', orderNumberParam);

      const errorMessage =
        error?.error?.description ||
        error?.message ||
        error?.reason ||
        'Payment failed';

      formData.append('error_message', errorMessage);

      // ✅ ALWAYS send paymentId (this fixes your issue)
      const paymentId =
        response?.razorpay_payment_id ||
        error?.metadata?.payment_id ||
        '';

      formData.append('paymentId', paymentId); // 👈 IMPORTANT

      // ✅ Send response as JSON
      formData.append('response', JSON.stringify(response || {}));
      console.log("respinse", response)

      console.log('📤 Sending failure payload:', {
        orderNumberParam,
        paymentId,
        response
      });

      const res = await fetch(`${BASE_URL}/ecom/payment`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
        },
        body: formData
      });

      const text = await res.text();

      try {
        const result = JSON.parse(text);
        console.log('✅ Payment Failure Response:', result);
      } catch {
        console.warn('⚠️ Non-JSON response:', text.substring(0, 200));
      }

    } catch (err) {
      console.warn('❌ Could not report payment failure:', err);
    }
  };

  /* ================= PLACE ORDER ================= */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAddress) { toast.error('Please select shipping address'); return; }
    if (!selectedShippingMethod) { toast.error('Please select shipping method'); return; }

    const method = shippingMethods.find(m => m.id === selectedShippingMethod);

   if (paymentMethod === 'cod') {
  try {
    setPlacingOrder(true);

    const formData = new FormData();
    formData.append('programType', 'submitOrder');
    formData.append('authToken', authToken || '');
    formData.append('shippingAddress', String(selectedAddress));
    formData.append('shippingMethod', String(selectedShippingMethod));
    formData.append('shippingAmount', String(deliveryCharge));

    const res = await fetch(`${BASE_URL}/ecom/order`, {
      method: 'POST',
      headers: { Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh' },
      body: formData
    });

    const result = await res.json();
    console.log('COD Order Response:', result);

    if (!result?.success) {
      toast.error(result?.message || 'Failed to place order');
      return;
    }

    // 🔥 Clear cart on backend first
    const clearFormData = new FormData();
    clearFormData.append('programType', 'removeAllFromCart');
    clearFormData.append('authToken', authToken || '');

    await fetch(`${BASE_URL}/ecom/order`, {
      method: 'POST',
      headers: { Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh' },
      body: clearFormData
    });

    // 🔥 Clear cart items locally immediately so UI empties right away
    cartItems.length = 0;

    // 🔥 Sync cart count in header to 0
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: 0 } }));

    // 🔥 Refresh cart state in parent
    await refreshCart();

    toast.success('Order placed successfully! 🎉');

    navigate('/order-success', {
      state: {
        orderId: result.order_id || result.data?.id,
        orderNumber: result.order_number || result.data?.order_number,
        paymentMethod: 'cod'
      },
      replace: true
    });

  } catch (err) {
    console.error('COD order error:', err);
    toast.error('Something went wrong. Please try again.');
  } finally {
    setPlacingOrder(false);
  }
}

    else if (paymentMethod === 'online') {
      let currentOrderNumber: string | null = null;

      try {
        setIsProcessingPayment(true);

        const orderData = await createRazorpayOrder();
        currentOrderNumber = orderData.orderNumber;
        setOrderNumber(currentOrderNumber);

        const paymentResponse = await initializeRazorpay(orderData);

        console.log("Payment response ", paymentResponse)

        // ✅ SAME FLOW AS WORKING CODE
        setPlacingOrder(true);

        const verificationResult = await verifyPayment(
          paymentResponse,
          currentOrderNumber
        );

        if (verificationResult.success) {
          toast.success("Payment successful! 🎉");

          await refreshCart();

          navigate("/order-success", {
            state: {
              orderId: verificationResult.order_id,
              orderNumber: currentOrderNumber
            },
            replace: true
          });
        } else {
          throw new Error("Verification failed");
        }

      } catch (error: any) {
        console.error("Payment Error:", error);

        // ✅ If user cancelled
        if (error?.message === "Payment cancelled by user") {
          toast.error("Payment cancelled.");

          handlePaymentFailure(
            error,
            currentOrderNumber,
            error?.response
          );
        }

        // ✅ If actual failure (NOT success case)
        else if (error?.message !== "Verification failed") {
          toast.error(error.message || "Payment failed");

          handlePaymentFailure(
            error,
            currentOrderNumber,
            error?.response
          );
        }
      }
      finally {
        setIsProcessingPayment(false);
        setPlacingOrder(false);
        razorpayRef.current = null;
      }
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

  // Cleanup razorpay instance on unmount
  useEffect(() => {
    return () => {
      razorpayRef.current?.close();
    };
  }, []);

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
        <Typography variant="h4" align="center" mb={4}>
          Checkout
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={4}>

            {/* LEFT – ADDRESS & SHIPPING */}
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

                        // Special handling for phone field
                        if (key === "phone") {
                          return (
                            <TextField
                              key={key}
                              label="PHONE"
                              fullWidth
                              value={value}
                              onChange={(e) => {
                                let phoneValue = e.target.value;
                                // Remove any existing +91 prefix if present
                                if (phoneValue.startsWith('+91')) {
                                  phoneValue = phoneValue.substring(3);
                                }
                                // Only allow numbers
                                phoneValue = phoneValue.replace(/[^0-9]/g, '');
                                // Limit to 10 digits
                                if (phoneValue.length <= 10) {
                                  setAddressForm((prev) => ({
                                    ...prev,
                                    [key]: phoneValue
                                  }));
                                }
                              }}
                              sx={{ mb: 2 }}
                              InputProps={{
                                startAdornment: (
                                  <Typography
                                    sx={{
                                      mr: 1,
                                      color: 'text.secondary',
                                      fontWeight: 500
                                    }}
                                  >
                                    +91
                                  </Typography>
                                )
                              }}
                              placeholder="9876543210"
                              helperText="Enter 10-digit mobile number"
                            />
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

              {/* Payment Method Selection */}
              <Card sx={{ mt: 3 }}>
                <CardContent>
                  <Typography fontWeight={700} mb={2}>
                    Payment Method
                  </Typography>

                  <RadioGroup
                    value={paymentMethod}
                    onChange={e => setPaymentMethod(e.target.value as 'cod' | 'online')}
                  >
                    <Box
                      sx={{
                        border: '1px solid #ddd',
                        borderRadius: 2,
                        p: 2,
                        mb: 1
                      }}
                    >
                      <FormControlLabel
                        value="cod"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography fontWeight={600}>
                              Cash on Delivery
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Pay when you receive the order
                            </Typography>
                          </Box>
                        }
                      />
                    </Box>

                    <Box
                      sx={{
                        border: '1px solid #ddd',
                        borderRadius: 2,
                        p: 2,
                        mb: 1
                      }}
                    >
                      <FormControlLabel
                        value="online"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography fontWeight={600}>
                              Online Payment (Razorpay)
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Pay securely via credit/debit card, UPI, net banking
                            </Typography>
                          </Box>
                        }
                      />
                    </Box>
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
                    disabled={placingOrder || isProcessingPayment}
                  >
                    {placingOrder ? 'Placing Order…' :
                      isProcessingPayment ? 'Processing Payment…' :
                        'Place Order'}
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

     window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: 0 } }));
    localStorage.setItem('cartCount', '0');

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
            <Route path="/pages/:slug" element={<Pages />} />
            <Route path="/pages/blog" element={<Blog />} />
            <Route path="/pages/careers" element={<Careers />} />
            {/* <Route path="/privacy-policy" element={<Privacy />} /> */}
            <Route path="/products" element={<AllProducts />} />
            <Route path="/track-order/:orderId" element={<TrackOrder />} />
            <Route path="/orders/:orderId" element={<OrderHistory />} />
            <Route path="/blogs-overview/:id" element={<BlogsOverview />} />
            {/* <Route path="/shipping-policy" element={<ShippingPolicy />} /> */}
            {/* <Route path="/return" element={<ReturnExchange />} /> */}
            <Route path="/invoice/:orderId" element={<InvoicePage />} />
            <Route path="/pages/jewelry-care" element={<JewelleryCare />} />
            <Route path="/pages/faq" element={<FAQ />} />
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
              path="/category/:slug/:subSlug"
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


