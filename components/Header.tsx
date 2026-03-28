import React, { useEffect, useState, useRef } from 'react';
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
  Menu,
  MenuItem,
  ListItemIcon,
  Divider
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
  Package,
  LogIn,
  Home,
  ChevronLeft
} from 'lucide-react';
import { getWishlistDetailsApi, searchProductsApi } from '../api';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

import {
  getCategoryDetails,
  getSubAndSubSubCategory,
  BASE_URL
} from '../api';
import { toast } from 'react-toastify';
import LOGO_URL from '../assets/mlogo.png'

const Header = ({ cartCount }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [subMap, setSubMap] = useState({});
  const [activeCat, setActiveCat] = useState(null);
  const [activeSubCat, setActiveSubCat] = useState(null);
  const [activeCalc, setActiveCalc] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  // Ref for search container
  const searchContainerRef = useRef(null);
  // Ref for mega menu timeout
  const megaMenuTimeoutRef = useRef(null);

  const authToken = localStorage.getItem('authToken');
  const isLoggedIn = !!authToken && authToken !== 'Guest';

  // State for Profile Dropdown
  const [anchorEl, setAnchorEl] = useState(null);
  const openProfileMenu = Boolean(anchorEl);

  const CATEGORY_IMAGE_BASE =
    "https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/category/";

  const PRODUCT_IMAGE_BASE =
    'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

  const DUMMY_IMAGE =
    "https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png";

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
          setCategories(res.data.data);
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

  /* ================= SEARCH FUNCTIONALITY ================= */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    if (searchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchOpen]);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [searchOpen]);

  // Auto-select first subcategory when mega menu opens (only for categories with sub-subcategories)
  useEffect(() => {
    if (activeCat !== null) {
      const subCategories = subMap[activeCat];
      if (subCategories && subCategories.length > 0) {
        // Check if any subcategory has sub-subcategories
        const hasAnySubSub = subCategories.some(sub =>
          sub.subCategories && sub.subCategories.length > 0
        );

        // If there are sub-subcategories, auto-select the first subcategory
        if (hasAnySubSub && subCategories[0]) {
          setActiveSubCat(subCategories[0].id);
        } else {
          // If no sub-subcategories, clear the active subcategory
          setActiveSubCat(null);
        }
      } else {
        setActiveSubCat(null);
      }
    }
  }, [activeCat, subMap]);

  useEffect(() => {
    const handleScroll = () => {
      if (searchOpen) {
        setSearchOpen(false);
      }
    };

    if (searchOpen) {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [searchOpen]);

  // Search effect
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }

    const delay = setTimeout(async () => {
      try {
        setSearchLoading(true);
        const result = await searchProductsApi(searchQuery);

        if (result?.success && Array.isArray(result.data)) {
          setSearchResults(result.data);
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
    }, 400);

    return () => clearTimeout(delay);
  }, [searchQuery]);

  /* ================= LOAD SUB CATEGORIES ================= */
  useEffect(() => {
    if (!categories.length) return;

    const preloadSubCategories = async () => {
      try {
        const promises = categories.map(async (cat) => {
          const res = await getSubAndSubSubCategory(cat.id);
          console.log("Subcat for", cat.name, res)

          if (
            res?.success === true &&
            res?.data?.category &&
            Array.isArray(res.data.category.subCategories)
          ) {
            return {
              id: cat.id,
              subs: res.data.category.subCategories
            };
          }

          return { id: cat.id, subs: [] };
        });

        const results = await Promise.all(promises);

        const mapped = {};
        results.forEach(r => {
          mapped[r.id] = r.subs;
        });

        setSubMap(mapped);
      } catch (err) {
        console.error('❌ Preload subcategories failed:', err);
      }
    };

    preloadSubCategories();
  }, [categories]);

  const handleCategoryNavigate = () => {
    setActiveCat(null);
    setActiveSubCat(null);
  };

  const handleMegaMenuEnter = (catId) => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setActiveCat(catId);
    setActiveSubCat(null);
  };

  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setActiveCat(null);
      setActiveSubCat(null);
    }, 200);
  };

  const handleSubCategoryEnter = (subCatId) => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
    }
    setActiveSubCat(subCatId);
  };

  /* ================= WISHLIST COUNT ================= */
  useEffect(() => {
    if (!isLoggedIn) {
      setWishlistCount(0);
      return;
    }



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

    const handleWishlistUpdated = (event) => {
      if (typeof event?.detail?.delta === 'number') {
        setWishlistCount(prev => Math.max(0, prev + event.detail.delta));
      }
    };

    window.addEventListener('wishlistUpdated', handleWishlistUpdated);

    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdated);
    };
  }, [isLoggedIn]);

  // FIXED: Improved getImageUrl function to handle different storage types
  const getImageUrl = (icon, storageType) => {
    if (!icon || icon === 'def.png' || icon === 'null' || icon === 'undefined') {
      return DUMMY_IMAGE;
    }

    // If storageType is 'public', use the BASE_URL
    if (storageType === 'public') {
      return `${BASE_URL}/uploads/${icon}`;
    }

    // If it's a full URL already, return as is
    if (icon.startsWith('http://') || icon.startsWith('https://')) {
      return icon;
    }

    // For other cases, try the category image base
    return `${CATEGORY_IMAGE_BASE}${icon}`;
  };

  /* ================= PROFILE HANDLERS ================= */
  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userProfile');
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('cart');

      toast.success('Logged out successfully');
      handleProfileClose();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Something went wrong while logging out');
    }
  };

  /* ================= MOBILE MENU CONTENT ================= */
  const mobileMenu = (
    <Box sx={{ width: 300 }} role="presentation">
      <Box
        sx={{
          p: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: 1,
          borderColor: 'divider'
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Box
            component="img"
            src={LOGO_URL}
            alt="Logo"
            sx={{ width: 32, height: 32, objectFit: 'contain' }}
          />
        </Stack>

        <IconButton onClick={() => setMobileOpen(false)}>
          <X size={22} />
        </IconButton>
      </Box>

      <List>
        {categories.map(cat => (
          <ListItem key={cat.id} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={`/category/${cat.slug}`}
              onClick={() => setMobileOpen(false)}
            >
              <ListItemText
                primary={cat.name}
                primaryTypographyProps={{ fontWeight: 600 }}
              />
              <ChevronRight size={16} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ mt: 2, borderTop: 1, borderColor: 'divider' }}>
        <List subheader={
          <Typography sx={{ px: 2, pt: 2, fontWeight: 700 }}>
            My Account
          </Typography>
        }>
          <List>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate('/');
                  setMobileOpen(false);
                }}
              >
                <ListItemIcon>
                  <Home size={18} />
                </ListItemIcon>
                <ListItemText primary="Home" />
              </ListItemButton>
            </ListItem>
          </List>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                navigate('/wishlist');
                setMobileOpen(false);
              }}
            >
              <ListItemIcon>
                <Heart size={18} />
              </ListItemIcon>
              <ListItemText primary="Wishlist" />
            </ListItemButton>
          </ListItem>

          {isLoggedIn && (
            <>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate('/profile');
                    setMobileOpen(false);
                  }}
                >
                  <ListItemIcon>
                    <User size={18} />
                  </ListItemIcon>
                  <ListItemText primary="My Profile" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate('/orders');
                    setMobileOpen(false);
                  }}
                >
                  <ListItemIcon>
                    <Package size={18} />
                  </ListItemIcon>
                  <ListItemText primary="My Orders" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                >
                  <ListItemIcon>
                    <LogOut size={18} />
                  </ListItemIcon>
                  <ListItemText primary="Logout" />
                </ListItemButton>
              </ListItem>
            </>
          )}

          {!isLoggedIn && (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate('/login');
                  setMobileOpen(false);
                }}
              >
                <ListItemIcon>
                  <LogIn size={18} />
                </ListItemIcon>
                <ListItemText primary="Login" />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Box>
    </Box>
  );

  return (
    <AppBar position="fixed" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
      {/* ================= TOP BAR ================= */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: 70, md: 100 } }}>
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
                  sx={{
                    width: { xs: 70, md: 130 },
                    height: { xs: 70, md: 100 },
                    objectFit: 'contain'
                  }}
                />
              </RouterLink>
            </Stack>

            {/* Search (Desktop) */}
            <Box
              ref={searchContainerRef}
              sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, px: 8, maxWidth: 600, position: 'relative' }}
            >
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
                  onFocus={() => {
                    if (searchResults.length > 0) {
                      setSearchOpen(true);
                    }
                  }}
                  onBlur={() => {
                    setTimeout(() => {
                      if (searchContainerRef.current && !searchContainerRef.current.contains(document.activeElement)) {
                        setSearchOpen(false);
                      }
                    }, 200);
                  }}
                />

                <IconButton
                  sx={{
                    p: '10px',
                    bgcolor: 'primary.main',
                    color: 'white',
                    borderRadius: 1,
                    '&:hover': { bgcolor: 'primary.dark' }
                  }}
                  onClick={() => {
                    if (searchQuery.trim()) {
                      navigate(`/search?q=${searchQuery}`);
                      setSearchOpen(false);
                    }
                  }}
                >
                  <Search size={18} />
                </IconButton>
              </Paper>

              {/* Search Dropdown */}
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
                    overflowY: 'auto',
                    boxShadow: '0px 4px 20px rgba(0,0,0,0.1)'
                  }}
                >
                  {searchLoading ? (
                    <Typography sx={{ p: 2, textAlign: 'center' }}>Searching...</Typography>
                  ) : searchResults.length > 0 ? (
                    <>
                      {searchResults.map((item) => (
                        <Box
                          key={item.id}
                          sx={{
                            p: 1.5,
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'grey.100' },
                            borderBottom: '1px solid',
                            borderColor: 'divider'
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
                                  : DUMMY_IMAGE
                              }
                              sx={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 1 }}
                              onError={(e) => {
                                (e.target).src = DUMMY_IMAGE;
                              }}
                            />
                            <Box sx={{ flex: 1 }}>
                              <Typography fontWeight={600} fontSize={14}>
                                {item.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                ₹{item.unit_price}
                              </Typography>
                              {item.categoryName && (
                                <Typography variant="caption" color="text.secondary" display="block">
                                  {item.categoryName}
                                </Typography>
                              )}
                            </Box>
                          </Stack>
                        </Box>
                      ))}

                      {/* See all results option */}
                      <Box
                        sx={{
                          p: 1.5,
                          textAlign: 'center',
                          borderTop: '1px solid',
                          borderColor: 'divider',
                          bgcolor: 'grey.50',
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'grey.100' }
                        }}
                        onClick={() => {
                          navigate(`/search?q=${searchQuery}`);
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                      >
                        <Typography variant="body2" color="primary.main" fontWeight={600}>
                          See all results ({searchResults.length}+)
                        </Typography>
                      </Box>
                    </>
                  ) : (
                    <Typography sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
                      No products found
                    </Typography>
                  )}
                </Paper>
              )}
            </Box>

            {/* Actions */}
            <Stack direction="row" alignItems="center" spacing={3}>
              <Stack direction="row" spacing={1} color="text.primary">
                {/* User Profile Icon */}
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

      {/* ================= PROFILE MENU DROPDOWN ================= */}
      <Menu
        anchorEl={anchorEl}
        open={openProfileMenu}
        onClose={handleProfileClose}
        onClick={handleProfileClose}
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
            {categories.length > 0 && (
              <Button
                component={RouterLink}
                to="/"
                onClick={() => {
                  setActiveCat(null);
                  setActiveSubCat(null);
                }}
                sx={{ color: 'white', py: 2, px: 3 }}
              >
                Home
              </Button>
            )}

            {categories.map((cat) => {
              const subCategories = Array.isArray(subMap[cat.id])
                ? subMap[cat.id]
                : null;

              const hasSubCategories = Array.isArray(subCategories) && subCategories.length > 0;
              const isActive = activeCat === cat.id;

              return (
                <Box
                  key={cat.id}
                  onMouseEnter={() => hasSubCategories && handleMegaMenuEnter(cat.id)}
                  onMouseLeave={handleMegaMenuLeave}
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

                  {/* Mega Menu Dropdown with Sidebar Layout */}
                  {/* Mega Menu Dropdown with Sidebar Layout */}
                  {/* Mega Menu Dropdown with Sidebar Layout */}
                  {isActive && subCategories && subCategories.length > 0 && (
                    <Paper
                      elevation={6}
                      onMouseEnter={() => handleMegaMenuEnter(activeCat)}
                      onMouseLeave={handleMegaMenuLeave}
                      sx={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        width: '100%',
                        zIndex: 1300,
                        mt: 0,
                        overflow: 'hidden',
                        borderTop: 'none',
                        display: 'flex',
                        minHeight: 450,
                        maxHeight: '80vh',
                      }}
                    >
                      {/* Check if ANY subcategory has sub-subcategories */}
                      {(() => {
                        const hasAnySubSub = subCategories.some(sub =>
                          sub.subCategories && sub.subCategories.length > 0
                        );

                        if (hasAnySubSub) {
                          // CASE 1: Category → SubCategory → SubSubCategory (Sidebar Layout)
                          return (
                            <>
                              {/* Sidebar - Sub Categories (without images) */}
                              <Box
                                sx={{
                                  width: 280,
                                  bgcolor: '#fafafa',
                                  borderRight: '1px solid',
                                  borderColor: '#eaeaea',
                                  overflowY: 'auto',
                                  py: 1
                                }}
                              >
                                <List disablePadding>
                                  {subCategories.map((sub) => {
                                    const hasSubSubCategories = sub.subCategories && sub.subCategories.length > 0;
                                    const isSubActive = activeSubCat === sub.id;

                                    return (
                                      <ListItem
                                        key={sub.id}
                                        disablePadding
                                        onMouseEnter={() => hasSubSubCategories && handleSubCategoryEnter(sub.id)}
                                        sx={{
                                          bgcolor: isSubActive ? '#fff' : 'transparent',
                                          borderLeft: isSubActive ? '3px solid' : 'none',
                                          borderLeftColor: 'primary.main',
                                          '&:hover': {
                                            bgcolor: '#f5f5f5'
                                          }
                                        }}
                                      >
                                        <ListItemButton
                                          onClick={() => {
                                            // If this subcategory has sub-subcategories, just select it
                                            if (hasSubSubCategories) {
                                              setActiveSubCat(sub.id);
                                            } else {
                                              // If no sub-subcategories, navigate to category page
                                              navigate(`/category/${cat.slug}`);
                                              setActiveCat(null);
                                              setActiveSubCat(null);
                                            }
                                          }}
                                          sx={{
                                            py: 1.2,
                                            px: 2,
                                            justifyContent: 'space-between'
                                          }}
                                        >
                                          <ListItemText
                                            primary={sub.name}
                                            primaryTypographyProps={{
                                              fontWeight: isSubActive ? 600 : 400,
                                              fontSize: '0.9rem',
                                              color: isSubActive ? 'primary.main' : 'text.primary'
                                            }}
                                          />
                                          {hasSubSubCategories && (
                                            <ChevronRight size={16} style={{ color: '#999' }} />
                                          )}
                                        </ListItemButton>
                                      </ListItem>
                                    );
                                  })}
                                </List>
                              </Box>

                              {/* Main Content - Sub Sub Categories with Images */}
                              <Box
                                sx={{
                                  flex: 1,
                                  p: 2.5,
                                  overflowY: 'auto',
                                  bgcolor: 'white'
                                }}
                              >
                                {(() => {
                                  // Get the current selected subcategory (activeSubCat)
                                  // If activeSubCat is null, use the first subcategory with sub-subcategories
                                  let currentSubCat = activeSubCat;

                                  if (!currentSubCat && subCategories.length > 0) {
                                    // Find the first subcategory that has sub-subcategories
                                    const firstSubWithSubSub = subCategories.find(sub =>
                                      sub.subCategories && sub.subCategories.length > 0
                                    );
                                    if (firstSubWithSubSub) {
                                      currentSubCat = firstSubWithSubSub.id;
                                    }
                                  }

                                  const selectedSub = subCategories.find(sub => sub.id === currentSubCat);

                                  // If no selected subcategory is found, show message
                                  if (!selectedSub) {
                                    return (
                                      <Box sx={{ textAlign: 'center', py: 4 }}>
                                        <Typography color="text.secondary">
                                          Select a category from the sidebar to view products
                                        </Typography>
                                      </Box>
                                    );
                                  }

                                  const subSubCategories = selectedSub?.subCategories || [];

                                  if (subSubCategories.length === 0) {
                                    return (
                                      <Box sx={{ textAlign: 'center', py: 4 }}>
                                        <Typography color="text.secondary">
                                          No sub-categories available
                                        </Typography>
                                      </Box>
                                    );
                                  }

                                  return (
                                    <Box>
                                      <Typography
                                        variant="subtitle1"
                                        sx={{
                                          mb: 2,
                                          fontWeight: 500,
                                          color: 'text.primary',
                                          fontSize: '1rem',
                                          borderBottom: '2px solid',
                                          borderBottomColor: 'primary.main',
                                          display: 'inline-block',
                                          pb: 0.5
                                        }}
                                      >
                                        {selectedSub.name}
                                      </Typography>

                                      <Grid container spacing={1.5} sx={{ mt: 0.5 }} rowSpacing={3}>
                                        {subSubCategories.map((subSub) => (
                                          <Grid item xs={6} sm={4} md={3} lg={2.4} key={subSub.id}>
                                            <Box
                                              onClick={() => {
                                                const subSubSlug = subSub.slug || subSub.name.toLowerCase().replace(/\s+/g, '-');
                                                const parentSlug = selectedSub.slug || selectedSub.name.toLowerCase().replace(/\s+/g, '-');

                                                // /category/gemstones/vedic-gems?sub=blue-topaz2
                                                navigate(`/category/${cat.slug}/${parentSlug}?sub=${subSubSlug}`);
                                                setActiveCat(null);
                                                setActiveSubCat(null);
                                              }}
                                              sx={{
                                                textAlign: 'center',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                gap: 0.75,
                                                cursor: 'pointer',
                                                textDecoration: 'none',
                                                color: 'inherit',
                                                transition: 'all 0.2s ease',
                                                '&:hover': {
                                                  transform: 'translateY(-4px)'
                                                }
                                              }}
                                            >
                                              <Box
                                                sx={{
                                                  width: '100%',
                                                  maxWidth: 130,
                                                  aspectRatio: '1/1',
                                                  borderRadius: 2,
                                                  overflow: 'hidden',
                                                  boxShadow: '0 3px 8px rgba(0,0,0,0.08)',
                                                  bgcolor: '#f8f8f8',
                                                  transition: 'box-shadow 0.2s ease',
                                                  '&:hover': {
                                                    boxShadow: '0 6px 12px rgba(0,0,0,0.12)'
                                                  }
                                                }}
                                              >
                                                <Box
                                                  component="img"
                                                  src={subSub.icon ? `${CATEGORY_IMAGE_BASE}${subSub.icon}` : DUMMY_IMAGE}
                                                  alt={subSub.name}
                                                  sx={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    transition: 'transform 0.3s ease',
                                                    '&:hover': {
                                                      transform: 'scale(1.05)'
                                                    }
                                                  }}
                                                  onError={(e) => {
                                                    e.target.src = DUMMY_IMAGE;
                                                  }}
                                                />
                                              </Box>

                                              <Typography
                                                variant="body2"
                                                align="center"
                                                sx={{
                                                  fontSize: '0.85rem',
                                                  fontWeight: 500,
                                                  lineHeight: 1.3,
                                                  color: '#333',
                                                  display: '-webkit-box',
                                                  WebkitLineClamp: 2,
                                                  WebkitBoxOrient: 'vertical',
                                                  overflow: 'hidden',
                                                  minHeight: '2.3em',
                                                  maxWidth: 130
                                                }}
                                              >
                                                {subSub.name}
                                              </Typography>
                                            </Box>
                                          </Grid>
                                        ))}
                                      </Grid>
                                    </Box>
                                  );
                                })()}
                              </Box>
                            </>
                          );
                        } else {
                          // CASE 2: Category → SubCategory (Grid Layout with Images)
                          return (
                            <Box
                              sx={{
                                width: '100%',
                                p: 2.5,
                                overflowY: 'auto',
                                bgcolor: 'white'
                              }}
                            >
                              <Typography
                                variant="h6"
                                sx={{
                                  mb: 2,
                                  fontWeight: 500,
                                  color: 'text.primary',
                                  borderBottom: '2px solid',
                                  borderBottomColor: 'primary.main',
                                  display: 'inline-block',
                                  pb: 0.5
                                }}
                              >
                                {categories.find(c => c.id === activeCat)?.name}
                              </Typography>

                              <Grid container spacing={1.5} sx={{ mt: 0.5 }} rowSpacing={3}>
                                {subCategories.map((sub) => (
                                  <Grid item xs={6} sm={4} md={3} lg={1.5} key={sub.id}>
                                    <Box
                                      onClick={() => {
                                        const slugifiedSub =
                                          sub.slug || sub.name.toLowerCase().replace(/\s+/g, '-');

                                        navigate(`/category/${cat.slug}?sub=${slugifiedSub}`);

                                        setActiveCat(null);
                                        setActiveSubCat(null);
                                      }}
                                      sx={{
                                        textAlign: 'center',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: 0.75,
                                        cursor: 'pointer',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                          transform: 'translateY(-4px)'
                                        }
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          width: '100%',
                                          maxWidth: 130,
                                          aspectRatio: '1/1',
                                          borderRadius: 2,
                                          overflow: 'hidden',
                                          boxShadow: '0 3px 8px rgba(0,0,0,0.08)',
                                          bgcolor: '#f8f8f8',
                                          transition: 'box-shadow 0.2s ease',
                                          '&:hover': {
                                            boxShadow: '0 6px 12px rgba(0,0,0,0.12)'
                                          }
                                        }}
                                      >
                                        <Box
                                          component="img"
                                          src={sub.icon ? `${CATEGORY_IMAGE_BASE}${sub.icon}` : DUMMY_IMAGE}
                                          alt={sub.name}
                                          sx={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.3s ease',
                                            '&:hover': {
                                              transform: 'scale(1.05)'
                                            }
                                          }}
                                          onError={(e) => {
                                            e.target.src = DUMMY_IMAGE;
                                          }}
                                        />
                                      </Box>

                                      <Typography
                                        variant="body2"
                                        align="center"
                                        sx={{
                                          fontSize: '0.85rem',
                                          fontWeight: 500,
                                          lineHeight: 1.3,
                                          color: '#333',
                                          display: '-webkit-box',
                                          WebkitLineClamp: 2,
                                          WebkitBoxOrient: 'vertical',
                                          overflow: 'hidden',
                                          minHeight: '2.3em',
                                          maxWidth: 130
                                        }}
                                      >
                                        {sub.name}
                                      </Typography>
                                    </Box>
                                  </Grid>
                                ))}
                              </Grid>
                            </Box>
                          );
                        }
                      })()}
                    </Paper>
                  )}
                </Box>
              );
            })}

            <Box
              sx={{ position: 'relative' }}
              onMouseEnter={() => setActiveCalc(true)}
              onMouseLeave={() => setActiveCalc(false)}
            >
              {categories.length > 0 && (
                <Button
                  endIcon={<ChevronDown size={14} />}
                  sx={{
                    color: 'white',
                    py: 2,
                    px: 3,
                    borderRadius: 0,
                    fontWeight: 500,
                  }}
                >
                  Calculators
                </Button>
              )}

              {activeCalc && (
                <Paper
                  elevation={6}
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    minWidth: 220,
                    zIndex: 1300,
                    borderRadius: '0 0 8px 8px',
                    overflow: 'hidden'
                  }}
                >
                  <List>
                    <ListItem disablePadding>
                      <ListItemButton
                        component={RouterLink}
                        to="/gemstone-recommendation"
                        onClick={() => setActiveCalc(false)}
                      >
                        <ListItemText primary="Gemstone Calculator" />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        component={RouterLink}
                        to="/bracelet-recommendation"
                        onClick={() => setActiveCalc(false)}
                      >
                        <ListItemText primary="Bracelet Calculator" />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        component={RouterLink}
                        to="/rudraksha-calculator"
                        onClick={() => setActiveCalc(false)}
                      >
                        <ListItemText primary="Rudraksha Calculator" />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        component={RouterLink}
                        to="/carat-ratti"
                        onClick={() => setActiveCalc(false)}
                      >
                        <ListItemText primary="Carat To Ratti" />
                      </ListItemButton>
                    </ListItem>
                  </List>
                </Paper>
              )}
            </Box>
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