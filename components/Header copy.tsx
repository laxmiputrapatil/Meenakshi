import React, { useState, useEffect } from 'react';
import { Search, User, Heart, ShoppingBag, Menu as MenuIcon, X, ChevronDown, Store, ChevronRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Container, Box, Typography, Button, IconButton, InputBase, Badge, Paper, Stack, Grid, Drawer, List, ListItem, ListItemText, ListItemButton } from '@mui/material';
import { NAV_ITEMS } from '../data';

interface HeaderProps {
  cartCount: number;
}

// Replace these with your actual image URLs
const CATEGORY_IMAGES = {
  rings: "https://gemsmantra.com/cdn/shop/collections/Yellow_Sapphire.jpg?v=1754975630&width=500",
  bracelets: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80",
  earrings: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  pendants: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  // Add more images for other categories
  necklaces: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  mangalsutra: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  bangles: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  nosepins: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  solitaire: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  gold: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  silver: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  platinum: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  diamond: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  // Add more as needed
};

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [activeSubSection, setActiveSubSection] = useState<number>(0);

  // Replace this URL with your actual logo URL
  const LOGO_URL = "../assets/mlogo.PNG";

  // Function to get image for a category
  const getCategoryImage = (categoryName: string) => {
    const key = categoryName.toLowerCase();
    // Check if we have a specific image for this category
    if (CATEGORY_IMAGES[key as keyof typeof CATEGORY_IMAGES]) {
      return CATEGORY_IMAGES[key as keyof typeof CATEGORY_IMAGES];
    }
    
    // Fallback to general category images
    if (key.includes('ring')) return CATEGORY_IMAGES.rings;
    if (key.includes('bracelet')) return CATEGORY_IMAGES.bracelets;
    if (key.includes('earring')) return CATEGORY_IMAGES.earrings;
    if (key.includes('pendant')) return CATEGORY_IMAGES.pendants;
    if (key.includes('necklace')) return CATEGORY_IMAGES.necklaces;
    if (key.includes('bangle')) return CATEGORY_IMAGES.bangles;
    if (key.includes('nosepin')) return CATEGORY_IMAGES.nosepins;
    
    // Default image
    return CATEGORY_IMAGES.rings;
  };

  // Reset active sub-section when opening a new mega menu
  useEffect(() => {
    setActiveSubSection(0);
  }, [activeMegaMenu]);

  // Enhanced function to add images to menu items
  const getMenuItemsWithImages = () => {
    return NAV_ITEMS.map(item => {
      if (item.sections) {
        // Add images to section items
        const sectionsWithImages = item.sections.map(section => ({
          ...section,
          items: section.items.map(subItem => ({
            ...subItem,
            // Use existing image or get one from our mapping
            image: subItem.image || getCategoryImage(subItem.name)
          }))
        }));
        return { ...item, sections: sectionsWithImages };
      }
      
      if (item.subCategories) {
        // Add images to subcategories
        const subCategoriesWithImages = item.subCategories.map(subCat => ({
          ...subCat,
          // Use existing image or get one from our mapping
          image: subCat.image || getCategoryImage(subCat.name)
        }));
        return { ...item, subCategories: subCategoriesWithImages };
      }
      
      return item;
    });
  };

  const menuItemsWithImages = getMenuItemsWithImages();

  // Mobile Menu Drawer Content
  const mobileMenu = (
      <Box sx={{ width: 300 }} role="presentation">
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 1, borderColor: 'divider' }}>
             <Stack direction="row" alignItems="center" spacing={1}>
                 {/* Logo in mobile menu */}
                 <Box
                   component="img"
                   src={LOGO_URL}
                   alt="Logo"
                   sx={{ width: 32, height: 32, objectFit: 'contain' }}
                 />
                 <Typography variant="h6" fontFamily="'Playfair Display', serif" fontWeight="bold" color="primary.main">Meenikshi</Typography>
             </Stack>
             <IconButton onClick={() => setIsMobileMenuOpen(false)}>
                 <X size={24} />
             </IconButton>
          </Box>
          <List>
              {menuItemsWithImages.map((item) => (
                  <ListItem key={item.label} disablePadding>
                      <ListItemButton component={RouterLink} to={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                          <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 'bold' }} />
                          <ChevronRight size={16} color="#999" />
                      </ListItemButton>
                  </ListItem>
              ))}
          </List>
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', mt: 2 }}>
             <Button variant="outlined" fullWidth startIcon={<User size={18}/>} sx={{ mb: 1 }}>My Account</Button>
             <Button variant="text" fullWidth color="inherit" startIcon={<Store size={18}/>}>Store Locator</Button>
          </Box>
      </Box>
  );

  return (
    <AppBar position="fixed" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
      {/* Top Bar */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: 64, md: 80 } }}>
            
            {/* Logo & Mobile Toggle */}
            <Stack direction="row" alignItems="center" spacing={2}>
              <IconButton edge="start" color="inherit" onClick={() => setIsMobileMenuOpen(true)} sx={{ display: { md: 'none' } }}>
                <MenuIcon size={24} />
              </IconButton>
              <RouterLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                 {/* Logo image instead of Avatar */}
                 <Box
                   component="img"
                   src={LOGO_URL}
                   alt="Logo"
                   sx={{ 
                     width: 60, 
                     height: 60, 
                     objectFit: 'contain',
                     borderRadius: 0 // Remove if you want square logo, keep if you want rounded
                   }}
                 />
                 <Typography variant="h5" color="primary.main" fontFamily="'Playfair Display', serif" fontWeight="bold" sx={{ display: { xs: 'none', sm: 'block' } }}>
                   MEENAKSHI
                 </Typography>
              </RouterLink>
            </Stack>

            {/* Search (Desktop) */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, px: 8, maxWidth: 600 }}>
               <Paper component="form" sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: '100%', bgcolor: 'grey.100', boxShadow: 'none' }}>
                  <InputBase sx={{ ml: 1, flex: 1 }} placeholder="Search for diamonds, gold..." />
                  <IconButton type="button" sx={{ p: '10px', bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' }, borderRadius: 1 }}>
                    <Search size={18} />
                  </IconButton>
               </Paper>
            </Box>

            {/* Actions */}
            <Stack direction="row" alignItems="center" spacing={3}>
               <Button variant="outlined" size="small" startIcon={<Store size={14} />} sx={{ display: { xs: 'none', lg: 'flex' }, borderRadius: 2, fontWeight: 'bold' }}>
                  Stores
               </Button>
               
               <Stack direction="row" spacing={1} color="text.primary">
                  <IconButton color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}><User size={24} strokeWidth={1.5} /></IconButton>
                  <IconButton color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}><Heart size={24} strokeWidth={1.5} /></IconButton>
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

      {/* Desktop Navigation */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', display: { xs: 'none', md: 'block' } }}>
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
           <Stack direction="row" justifyContent="center" spacing={0}>
             {menuItemsWithImages.map((item) => (
               <Box 
                 key={item.label}
                 onMouseEnter={() => setActiveMegaMenu(item.label)}
                 onMouseLeave={() => setActiveMegaMenu(null)}
               >
                 <Button 
                   component={RouterLink}
                   to={item.href}
                   endIcon={(item.sections || item.subCategories) ? <ChevronDown size={14} /> : null}
                   sx={{ 
                     color: 'white', 
                     py: 2, px: 3, 
                     borderRadius: 0,
                     fontWeight: 500,
                     letterSpacing: 0.5,
                     opacity: activeMegaMenu === item.label ? 1 : 0.9,
                     bgcolor: activeMegaMenu === item.label ? 'primary.dark' : 'transparent',
                     '&:hover': { bgcolor: 'primary.dark', opacity: 1 }
                   }}
                 >
                   {item.label}
                 </Button>
                 
                 {/* Mega Menu Dropdown with Images */}
                 {activeMegaMenu === item.label && (item.sections || item.subCategories) && (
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
                            borderTop: 'none'
                        }}
                    >
                        {item.sections ? (
                            <Box sx={{ display: 'flex', minHeight: 320 }}>
                                {/* Sidebar */}
                                <Box sx={{ width: 240, borderRight: 1, borderColor: 'divider', bgcolor: '#f9f9f9', py: 2 }}>
                                    {item.sections.map((sec, idx) => (
                                        <Box
                                            key={idx}
                                            onMouseEnter={() => setActiveSubSection(idx)}
                                            sx={{
                                                py: 1.5,
                                                px: 3,
                                                cursor: 'pointer',
                                                bgcolor: activeSubSection === idx ? '#fff0f0' : 'transparent',
                                                borderLeft: 4,
                                                borderColor: activeSubSection === idx ? 'primary.main' : 'transparent',
                                                transition: 'all 0.2s ease',
                                                '&:hover': { bgcolor: '#fff0f0' }
                                            }}
                                        >
                                            <Typography 
                                                variant="subtitle2" 
                                                fontWeight={activeSubSection === idx ? 'bold' : 'medium'}
                                                color={activeSubSection === idx ? 'primary.main' : 'text.primary'}
                                                sx={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: 0.5 }}
                                            >
                                                {sec.title}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>
                                
                                {/* Content Grid with Images */}
                                <Box sx={{ flex: 1, p: 4, bgcolor: '#fff' }}>
                                    <Grid container spacing={3}>
                                        {item.sections[activeSubSection].items.map((sub, idx) => (
                                            <Grid item xs={6} sm={4} md={2.4} key={idx} sx={{ minWidth: 110 }}>
                                                <RouterLink to={`/category/${sub.name.toLowerCase().replace(/ /g, '-')}`} style={{ textDecoration: 'none' }}>
                                                    <Box sx={{ 
                                                        textAlign: 'center',
                                                        transition: 'transform 0.2s',
                                                        '&:hover': { transform: 'translateY(-5px)' },
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        alignItems: 'center'
                                                    }}>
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
                                                                src={sub.image}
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
                                                        <Typography 
                                                            variant="body2" 
                                                            color="text.primary" 
                                                            align="center"
                                                            sx={{ 
                                                                fontSize: '0.8rem', 
                                                                lineHeight: 1.3,
                                                                fontWeight: 500,
                                                                maxWidth: '100%'
                                                            }}
                                                        >
                                                            {sub.name}
                                                        </Typography>
                                                    </Box>
                                                </RouterLink>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Box>
                            </Box>
                        ) : (
                            <Box sx={{ p: 4 }}>
                                <Grid container spacing={4}>
                                    {item.subCategories?.map((sub, idx) => (
                                        <Grid item xs={3} sm={2} key={idx} textAlign="center">
                                            <RouterLink to={`/category/${sub.name.toLowerCase().replace(/ /g, '-')}`} style={{ textDecoration: 'none' }}>
                                                <Box sx={{ transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.05)' } }}>
                                                    <Box 
                                                        component="img" 
                                                        src={sub.image} 
                                                        alt={sub.name}
                                                        sx={{ 
                                                            width: '100%', 
                                                            borderRadius: 2, 
                                                            mb: 1.5, 
                                                            boxShadow: 1, 
                                                            aspectRatio: '1/1', 
                                                            objectFit: 'cover',
                                                            minHeight: '120px',
                                                            backgroundColor: '#f5f5f5'
                                                        }} 
                                                    />
                                                    <Typography variant="body2" color="text.primary" fontWeight="medium">{sub.name}</Typography>
                                                </Box>
                                            </RouterLink>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        )}
                    </Paper>
                 )}
               </Box>
             ))}
           </Stack>
        </Container>
      </Box>

      {/* Mobile Menu Drawer */}
      <Drawer
          anchor="left"
          open={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
      >
          {mobileMenu}
      </Drawer>
    </AppBar>
  );
};

export default Header;