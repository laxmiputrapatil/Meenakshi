import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  Badge,
  Paper,
  Stack,
  Grid,
  Drawer,
  InputBase,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,           // Added
  MenuItem,       // Added
  ListItemIcon    // Added
} from '@mui/material';
import {
  Menu as MenuIcon,
  X,
  ChevronDown,
  ShoppingBag,
  User,
  Search,
  Heart,
  Store,
  ChevronRight,
  LogOut,
  Package,          // Added
  LogIn
} from 'lucide-react';
import { getWishlistDetailsApi, searchProductsApi } from '../api';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

import {
  getCategoryDetails,
  getSubAndSubSubCategory,
  BASE_URL
} from '../api';
import { toast } from 'react-toastify';


const Header = ({ cartCount }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [subMap, setSubMap] = useState({});
  const [activeCat, setActiveCat] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const isLoggedIn = Boolean(localStorage.getItem('Guest'));


  // NEW: State for Profile Dropdown
  const [anchorEl, setAnchorEl] = useState(null);
  const openProfileMenu = Boolean(anchorEl);

  const LOGO_URL = '/assets/mlogo.PNG';
  const CATEGORY_IMAGE_BASE =
    "https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/category/";

  const PRODUCT_IMAGE_BASE =
    'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';


  /* ================= LOAD CATEGORIES ================= */
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await getCategoryDetails();

        console.log('CATEGORY API RESPONSE:', res);

        if (
          res?.data?.success &&
          Array.isArray(res.data.data)
        ) {
          setCategories(res.data.data); // ✅ FIX
        } else {
          setCategories([]);
        }
      } catch (err) {
        console.error('Category load error:', err);
        setCategories([]);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }

    const delay = setTimeout(async () => {
      try {
        setSearchLoading(true);

        // ✅ USE YOUR API
        const result = await searchProductsApi();

        if (result?.success && Array.isArray(result.data)) {
          const filtered = result.data.filter((p: any) =>
            p.name?.toLowerCase().includes(searchQuery.toLowerCase())
          );

          setSearchResults(filtered.slice(0, 6)); // max 6 results
          setSearchOpen(true);
        } else {
          setSearchResults([]);
          setSearchOpen(false);
        }
      } catch (err) {
        console.error('Search error', err);
        setSearchResults([]);
        setSearchOpen(false);
      } finally {
        setSearchLoading(false);
      }
    }, 400); // debounce

    return () => clearTimeout(delay);
  }, [searchQuery]);




  /* ================= LOAD SUB CATEGORIES ================= */
  const loadSubData = async (id: number | string) => {
    if (!id || subMap[id]) return;

    try {
      const res = await getSubAndSubSubCategory(id);

      console.log('🔍 SUB CATEGORY FULL RESPONSE:', res);

      // ✅ CORRECT PATH (based on your API response)
      if (
        res?.success === true &&
        res?.data?.category &&
        Array.isArray(res.data.category.subCategories)
      ) {
        const subCategories = res.data.category.subCategories;

        console.log('📂 SUB CATEGORIES:', subCategories);

        setSubMap(prev => ({
          ...prev,
          [id]: subCategories
        }));
      } else {
        console.warn('⚠️ No sub categories found for:', id);
        setSubMap(prev => ({
          ...prev,
          [id]: []
        }));
      }
    } catch (err) {
      console.error('❌ Subcategory load error:', err);
    }
  };


  const handleCategoryNavigate = () => {
    setActiveCat(null);
  };




  useEffect(() => {
    const token = localStorage.getItem('authToken') || 'Guest'
    if (!token) {
      setWishlistCount(0);
      return;
    }

    // ✅ INITIAL LOAD (API)
    const loadInitialCount = async () => {
      try {
        const res = await getWishlistDetailsApi();
        if (res?.success && Array.isArray(res.data)) {
          setWishlistCount(res.data.length);
        }
      } catch (err) {
        console.error(err);
      }
    };

    loadInitialCount();

    // 🔥 LIVE UPDATE FROM EVENT (NO API CALL)
    const handleWishlistUpdated = (event: any) => {
      if (typeof event?.detail?.count === 'number') {
        setWishlistCount(event.detail.count);
      }
    };

    window.addEventListener('wishlistUpdated', handleWishlistUpdated);

    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdated);
    };
  }, []);



  const getImageUrl = (icon, storageType) => {
    if (!icon) return '';
    return storageType === 'public'
      ? `${BASE_URL}/uploads/${icon}`
      : `/${icon}`;
  };

  /* ================= PROFILE HANDLERS (NEW) ================= */
  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    try {
      // 🔐 Clear auth data
      localStorage.removeItem('authToken');
      localStorage.removeItem('userProfile');
      localStorage.removeItem('isLoggedIn');

      // 🧹 Optional: clear cart or other user data
      localStorage.removeItem('cart'); // only if you store cart in LS

      // 🔔 Feedback
      toast.success('Logged out successfully');

      // 🔽 Close profile menu
      handleProfileClose();

      // 🚀 Redirect
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Something went wrong while logging out');
    }
  };

  /* ================= MOBILE MENU CONTENT ================= */
  const mobileMenu = (
    <Box sx={{ width: 300 }} role="presentation">
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 1, borderColor: 'divider' }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Box
            component="img"
            src={LOGO_URL}
            alt="Logo"
            sx={{ width: 32, height: 32, objectFit: 'contain' }}
          />
          <Typography variant="h6" fontFamily="'Playfair Display', serif" fontWeight="bold" color="primary.main">
            Meenakshi
          </Typography>
        </Stack>
        <IconButton onClick={() => setMobileOpen(false)}>
          <X size={24} />
        </IconButton>
      </Box>
      <List>
        {categories.map((cat) => (
          <ListItem key={cat.id} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={`/category/${cat.slug}`}
              onClick={() => setMobileOpen(false)}
            >
              <ListItemText primary={cat.name} primaryTypographyProps={{ fontWeight: 'bold' }} />
              <ChevronRight size={16} color="#999" />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', mt: 2 }}>
        <Button variant="outlined" fullWidth startIcon={<User size={18} />} sx={{ mb: 1 }}>My Account</Button>
        <Button variant="text" fullWidth color="inherit" startIcon={<Store size={18} />}>Store Locator</Button>
      </Box>
    </Box>
  );

  return (
    <AppBar position="fixed" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
      {/* ================= TOP BAR ================= */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: 64, md: 80 } }}>

            {/* Logo & Mobile Toggle */}
            <Stack direction="row" alignItems="center" spacing={2}>
              <IconButton edge="start" color="inherit" onClick={() => setMobileOpen(true)} sx={{ display: { md: 'none' } }}>
                <MenuIcon size={24} />
              </IconButton>
              <RouterLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Box
                  component="img"
                  src={LOGO_URL}
                  alt="Logo"
                  sx={{ width: 60, height: 60, objectFit: 'contain' }}
                />
                <Typography variant="h5" color="primary.main" fontFamily="'Playfair Display', serif" fontWeight="bold" sx={{ display: { xs: 'none', sm: 'block' } }}>
                  MEENAKSHI
                </Typography>
              </RouterLink>
            </Stack>

            {/* Search (Desktop) */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, px: 8, maxWidth: 600, position: 'relative' }}>
              <Paper
                sx={{
                  p: '2px 4px',
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  bgcolor: 'grey.100',
                  boxShadow: 'none'
                }}
              >
                <InputBase
                  sx={{ ml: 1, flex: 1 }}
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchResults.length && setSearchOpen(true)}
                />

                <IconButton
                  sx={{
                    p: '10px',
                    bgcolor: 'primary.main',
                    color: 'white',
                    borderRadius: 1,
                    '&:hover': { bgcolor: 'primary.dark' }
                  }}
                >
                  <Search size={18} />
                </IconButton>
              </Paper>

              {/* 🔽 SEARCH DROPDOWN */}
              {searchOpen && (
                <Paper
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    zIndex: 1500,
                    mt: 1,
                    maxHeight: 320,
                    overflowY: 'auto'
                  }}
                >
                  {searchLoading ? (
                    <Typography sx={{ p: 2 }}>Searching...</Typography>
                  ) : searchResults.length ? (
                    searchResults.map((item) => (
                      <Box
                        key={item.id}
                        sx={{
                          p: 1.5,
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'grey.100' }
                        }}
                        onClick={() => {
                          navigate(`/product/${item.id}`);
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            component="img"
                            src={
                              item.thumbnail
                                ? `${PRODUCT_IMAGE_BASE}${item.thumbnail}`
                                : '/placeholder-product.png'
                            }

                            sx={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 1 }}
                          />
                          <Box>
                            <Typography fontWeight={600} fontSize={14}>
                              {item.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              ₹{item.unit_price}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    ))
                  ) : (
                    <Typography sx={{ p: 2 }}>No products found</Typography>
                  )}
                </Paper>
              )}
            </Box>

            {/* Actions */}
            <Stack direction="row" alignItems="center" spacing={3}>


              <Stack direction="row" spacing={1} color="text.primary">
                {/* User Profile Icon with Click Handler */}
                <IconButton
                  color="inherit"
                  sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
                  onClick={handleProfileClick}
                >
                  <User size={24} strokeWidth={1.5} />
                </IconButton>

                <IconButton
                  color="inherit"
                  sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
                  onClick={() => navigate('/wishlist')}
                >
                  <Badge
                    badgeContent={wishlistCount}
                    color="error"
                    invisible={wishlistCount === 0}
                  >
                    <Heart size={24} strokeWidth={1.5} />
                  </Badge>
                </IconButton>

                <IconButton component={RouterLink} to="/cart" color="inherit">
                  <Badge badgeContent={cartCount} color="primary">
                    <ShoppingBag size={24} strokeWidth={1.5} />
                  </Badge>
                </IconButton>
              </Stack>
            </Stack>
          </Toolbar>
        </Container>
      </Box>

      {/* ================= PROFILE MENU DROPDOWN (NEW) ================= */}
      <Menu
        anchorEl={anchorEl}
        open={openProfileMenu}
        onClose={handleProfileClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.15))',
            mt: 1.5,
            minWidth: 180,
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* 🔐 NOT LOGGED IN */}
        {!isLoggedIn && (
          <MenuItem
            onClick={() => {
              handleProfileClose();
              navigate('/login');
            }}
          >
            <ListItemIcon>
              <LogIn size={18} />
            </ListItemIcon>
            Login
          </MenuItem>
        )}


        {/* ✅ LOGGED IN */}
        {isLoggedIn && (
          <>
            <MenuItem component={RouterLink} to="/profile">
              <ListItemIcon>
                <User size={18} />
              </ListItemIcon>
              My Profile
            </MenuItem>

            <MenuItem component={RouterLink} to="/orders">
              <ListItemIcon>
                <Package size={18} />
              </ListItemIcon>
              My Orders
            </MenuItem>

            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogOut size={18} />
              </ListItemIcon>
              Log Out
            </MenuItem>
          </>
        )}
      </Menu>


      {/* ================= DESKTOP NAVIGATION ================= */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', display: { xs: 'none', md: 'block' } }}>
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Stack direction="row" justifyContent="center" spacing={0}>
            <Button
              component={RouterLink}
              to="/"
              onClick={() => setActiveCat(null)}
              sx={{
                color: 'white',
                py: 2,
                px: 3,
                borderRadius: 0,
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.12)'
                }
              }}
            >
              Home
            </Button>
            {categories.map((cat) => {
              const subCategories = Array.isArray(subMap[cat.id])
                ? subMap[cat.id]
                : null;

              const hasSubCategories = Array.isArray(subCategories) && subCategories.length > 0;


              const isActive = activeCat === cat.id;

              return (
                <Box
                  key={cat.id}
                  onMouseEnter={() => {
                    loadSubData(cat.id);
                    if (hasSubCategories) {
                      setActiveCat(cat.id);
                    }
                  }}

                  onMouseLeave={() => setActiveCat(null)}
                >
                  <Button
                    component={RouterLink}
                    to={`/category/${cat.slug}`}
                    onClick={handleCategoryNavigate}
                    endIcon={hasSubCategories ? <ChevronDown size={14} /> : null}
                    sx={{
                      color: 'white',
                      py: 2,
                      px: 3,
                      borderRadius: 0,
                      fontWeight: 500,
                    }}
                  >
                    {cat.name}
                  </Button>



                  {/* Mega Menu Dropdown */}
                  {isActive && subCategories.length > 0 && (
                    <Paper
                      elevation={6}
                      sx={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        width: '100%',
                        zIndex: 1300,
                        mt: 0,
                        borderRadius: '0 0 8px 8px',
                        overflow: 'hidden',
                        borderTop: 'none',
                        p: 4
                      }}
                    >
                      <Grid container spacing={4}>
                        {subCategories.map((sub) => (
                          <Grid item xs={6} sm={4} md={2.4} key={sub.id}>
                            <RouterLink
                              to={`/category/${cat.slug}`}
                              onClick={handleCategoryNavigate}
                              style={{ textDecoration: 'none' }}
                            >
                              <Box sx={{
                                textAlign: 'center',
                                transition: 'transform 0.2s',
                                '&:hover': { transform: 'translateY(-5px)' },
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                              }}>
                                {/* Image Container */}
                                <Box sx={{
                                  width: 100,
                                  height: 100,
                                  borderRadius: 3,
                                  overflow: 'hidden',
                                  mb: 1.5,
                                  position: 'relative',
                                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                  bgcolor: 'grey.50',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}>
                                  <Box
                                    component="img"
                                    src={
                                      sub.icon
                                        ? `${CATEGORY_IMAGE_BASE}${sub.icon}`
                                        : "/placeholder-category.png"
                                    }
                                    alt={sub.name}
                                    sx={{
                                      width: '100%',
                                      height: '100%',
                                      objectFit: 'cover',
                                      transition: 'transform 0.3s ease',
                                      '&:hover': { transform: 'scale(1.05)' }
                                    }}
                                  />

                                </Box>
                                {/* Text */}
                                <Typography
                                  variant="body2"
                                  color="text.primary"
                                  align="center"
                                  sx={{
                                    fontSize: '0.8rem',
                                    lineHeight: 1.3,
                                    fontWeight: 500
                                  }}
                                >
                                  {sub.name}
                                </Typography>
                              </Box>
                            </RouterLink>
                          </Grid>
                        ))}
                      </Grid>
                    </Paper>
                  )}
                </Box>
              );
            })}
          </Stack>
        </Container>
      </Box>

      {/* ================= MOBILE MENU DRAWER ================= */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        {mobileMenu}
      </Drawer>
    </AppBar>
  );
};

export default Header;