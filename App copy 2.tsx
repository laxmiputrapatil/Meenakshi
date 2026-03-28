import React, { useState, useEffect } from 'react';
import { Routes, Route, Link as RouterLink, useParams, useNavigate, useLocation, BrowserRouter } from 'react-router-dom';
import { 
  ThemeProvider, createTheme, CssBaseline, Box, Container, Grid, Typography, 
  Button, IconButton, Breadcrumbs, Link, Select, MenuItem, Stack, Chip, 
  Table, TableBody, TableCell, TableContainer, TableRow, Paper, Card, 
  CardContent, TextField, Divider, Avatar, Badge, Rating
} from '@mui/material';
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
import TrackOrder from './TrackOrder';
import ShippingPolicy from './ShippingPolicy';
import ReturnExchange from './ReturnsExchange';
import JewelleryCare from './components/JewelleryCare';
import FAQ from './components/FAQ';
import BlogandUpdate from './components/BlogandUpdate';
import SignUp from './components/SignUp';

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
const HomePage: React.FC<{ addToCart: (p: Product) => void, onQuickView: (p: Product) => void }> = ({ addToCart, onQuickView }) => (
  <>
    <Hero />
    <CategorySection />
    <ProductList addToCart={addToCart} onQuickView={onQuickView} />
    <VideoBanner />
    <ReelsSection />
    <Features />
    <BlogandUpdate />
  </>
);

// 2. CATEGORY PAGE
const CategoryPage: React.FC<{ addToCart: (p: Product) => void, onQuickView: (p: Product) => void }> = ({ addToCart, onQuickView }) => {
  const { slug } = useParams<{ slug: string }>();
  const [selectedNavItem, setSelectedNavItem] = useState<string>('About');
  
  // Define slug arrays at the component level so they're accessible everywhere
  const gemstoneSlugs = [
    'yellow-sapphire', 'blue-sapphire', 'ruby', 'emerald', 'red-coral', 
    'hessonite', 'pearl', 'cats-eye', 'opal', 'turquoise', 'moonstone',
    'peridot', 'amethyst', 'aquamarine', 'topaz', 'diamond', 'zircon',
    'garnet', 'tourmaline', 'citrine', 'labradorite', 'lapis-lazuli',
    'malachite', 'onyx', 'peridot', 'quartz', 'sapphire', 'spinel',
    'tanzanite', 'zoisite'
  ];
  
  const rudrakshaSlugs = [
    '1-mukhi-rudraksha-savar', '2-mukhi-rudraksha', '3-mukhi-rudraksha', 
    '4-mukhi-rudraksha', '5-mukhi-rudraksha', '6-mukhi-rudraksha',
    '7-mukhi-rudraksha', '8-mukhi-rudraksha', '9-mukhi-rudraksha',
    '10-mukhi-rudraksha', '11-mukhi-rudraksha', '12-mukhi-rudraksha',
    '13-mukhi-rudraksha', '14-mukhi-rudraksha', 'ganesha-rudraksha',
    'gauri-shankar-rudraksha', 'garbhagauri-rudraksha', 'rudraksha-mala',
    'rudraksha-bracelet', 'rudraksha-pendant'
  ];
  
  const malaSlugs = [
    'crystal-mala', 'tulsi-mala', 'karungali-mala', 'rudraksha-mala',
    'japa-mala', 'silver-mala', 'rose-quartz-mala', 'sandlewood-mala',
    'lotus-seed-mala', 'bodhi-seed-mala', 'rudraksha-mala', 'gemstone-mala',
    'pearl-mala', 'amber-mala', 'coral-mala', 'turquoise-mala',
    '108-bead-mala', '54-bead-mala', '27-bead-mala', 'wrist-mala'
  ];
  
  const braceletSlugs = [
    'dhan-yog-bracelet', 'amethyst-bracelet', 'green-aventurine-bracelet',
    'cats-eye-bracelet', 'pyrite-bracelet', 'pearl-bracelet',
    'rudraksha-bracelet', 'black-onyx-bracelet', 'tiger-eye-bracelet',
    'lava-stone-bracelet', 'rose-quartz-bracelet', 'blue-sapphire-bracelet',
    'yellow-sapphire-bracelet', 'emerald-bracelet', 'ruby-bracelet',
    'coral-bracelet', 'gemstone-bracelet', 'silver-bracelet',
    'gold-bracelet', 'copper-bracelet'
  ];
  
  const giftSlugs = [
    'gemstone-gift-set', 'rudraksha-gift-set', 'mala-gift-set',
    'bracelet-gift-set', 'spiritual-gift-box', 'customized-gift',
    'corporate-gifts', 'wedding-gifts', 'birthday-gifts', 'anniversary-gifts',
    'festival-gifts', 'pooja-gift-set', 'meditation-kit', 'yoga-gift-set',
    'feng-shui-gift', 'vastu-gift', 'astrology-consultation-gift'
  ];

  // Determine what type of slug this is
  const isMainCategory = (slug: string) => {
    const mainCategories = ['gemstones', 'rudraksha', 'mala', 'bracelets', 'gifts'];
    return mainCategories.includes(slug.toLowerCase());
  };

  const isGemstoneProduct = gemstoneSlugs.includes(slug?.toLowerCase() || '');
  const isRudrakshaProduct = rudrakshaSlugs.includes(slug?.toLowerCase() || '');
  const isMalaProduct = malaSlugs.includes(slug?.toLowerCase() || '');
  const isBraceletProduct = braceletSlugs.includes(slug?.toLowerCase() || '');
  const isGiftProduct = giftSlugs.includes(slug?.toLowerCase() || '');

  // Get products based on slug type
  const getProductsForSlug = () => {
    if (!slug) return PRODUCTS;
    
    const slugLower = slug.toLowerCase();
    
    // Check for main categories first
    if (isMainCategory(slugLower)) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === slugLower);
    }
    
    // Check for specific gemstone products
    if (isGemstoneProduct) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === 'gemstones');
    }
    
    // Check for specific rudraksha products
    if (isRudrakshaProduct) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === 'rudraksha');
    }
    
    // Check for specific mala products
    if (isMalaProduct) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === 'mala');
    }
    
    // Check for specific bracelet products
    if (isBraceletProduct) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === 'bracelets');
    }
    
    // Check for specific gift products
    if (isGiftProduct) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === 'gifts');
    }
    
    // Default: return all products
    return PRODUCTS;
  };

  const products = getProductsForSlug();
  const categoryInfo = CATEGORIES.find(c => c.slug === slug);
  const title = categoryInfo ? categoryInfo.name : slug ? slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ') : 'Collection';

  // Define navigation items for different categories
  const getNavItemsForCategory = () => {
    if (!slug) return [];
    
    // Check if it's a specific product page and return appropriate navigation
    if (isGemstoneProduct) {
      return [
        'About',
        'How to Wear',
        'Clean & Care',
        'Who Should Wear',
        'Benefits',
        'Types',
        'Quality & Price',
        'Buyer Beware',
        'FAQs'
      ];
    }
    
    if (isRudrakshaProduct) {
      return [
        'Introduction',
        'How to Wear',
        'Mantras',
        'Benefits',
        'Types',
        'Authenticity Check',
        'Care Guide',
        'FAQs'
      ];
    }
    
    if (isMalaProduct) {
      return [
        'Introduction',
        'How to Use',
        'Types',
        'Benefits',
        'Bead Count',
        'Materials',
        'Care & Cleaning',
        'FAQs'
      ];
    }
    
    if (isBraceletProduct) {
      return [
        'Introduction',
        'How to Wear',
        'Types',
        'Benefits',
        'Materials',
        'Sizing Guide',
        'Care & Cleaning',
        'FAQs'
      ];
    }
    
    if (isGiftProduct) {
      return [
        'Introduction',
        'Occasions',
        'Gift Ideas',
        'Customization',
        'Packaging',
        'Personalization',
        'Delivery',
        'FAQs'
      ];
    }
    
    // Check for main categories
    switch(slug.toLowerCase()) {
      case 'gemstones':
        return [
          'About',
          'How to Wear',
          'Clean & Care',
          'Who Should Wear',
          'Benefits',
          'Types',
          'Quality & Price',
          'Buyer Beware',
          'FAQs'
        ];
      case 'rudraksha':
        return [
          'Introduction',
          'How to Wear',
          'Mantras',
          'Benefits',
          'Types',
          'Authenticity Check',
          'Care Guide',
          'FAQs'
        ];
      case 'mala':
        return [
          'Introduction',
          'How to Use',
          'Types',
          'Benefits',
          'Bead Count',
          'Materials',
          'Care & Cleaning',
          'FAQs'
        ];
      case 'bracelets':
        return [
          'Introduction',
          'How to Wear',
          'Types',
          'Benefits',
          'Materials',
          'Sizing Guide',
          'Care & Cleaning',
          'FAQs'
        ];
      case 'gifts':
        return [
          'Introduction',
          'Occasions',
          'Gift Ideas',
          'Customization',
          'Packaging',
          'Personalization',
          'Delivery',
          'FAQs'
        ];
      default:
        return [
          'Introduction',
          'Types',
          'Benefits',
          'Care Guide',
          'FAQs'
        ];
    }
  };

  const navItems = getNavItemsForCategory();

  // Function to handle navigation item click - NO SCROLLING
  const handleNavClick = (item: string) => {
    setSelectedNavItem(item);
  };

  // Function to render content based on selected navigation item
  const renderContent = () => {
    const isGemstone = isGemstoneProduct || slug === 'gemstones';
    const isRudraksha = isRudrakshaProduct || slug === 'rudraksha';
    const isMala = isMalaProduct || slug === 'mala';
    const isBracelet = isBraceletProduct || slug === 'bracelets';
    const isGift = isGiftProduct || slug === 'gifts';

    switch(selectedNavItem) {
      case 'About':
      case 'Introduction':
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              {isGemstone ? `About ${title}` : 
               isRudraksha ? `Introduction to ${title}` :
               isMala ? `About ${title}` :
               isBracelet ? `Introduction to ${title}` :
               isGift ? `About ${title}` : `Introduction to ${title}`}
            </Typography>
            <Typography variant="body1" paragraph>
              {isGemstone ? `${title} is a precious gemstone known for its spiritual and healing properties. It has been used for centuries in various cultures for its metaphysical benefits and aesthetic beauty.` :
               isRudraksha ? `${title} is a sacred bead that holds immense spiritual significance in Hinduism. These beads are believed to be the tears of Lord Shiva and are used for meditation and spiritual growth.` :
               isMala ? `${title} is a traditional prayer bead necklace used in various spiritual practices for meditation, chanting, and prayer. Each mala has specific significance based on its materials and bead count.` :
               isBracelet ? `${title} is a beautiful piece of spiritual jewelry that combines aesthetics with metaphysical benefits. These bracelets are designed to bring positive energy and protection to the wearer.` :
               isGift ? `${title} represents thoughtfully curated spiritual gifts that bring blessings, positivity, and good fortune to your loved ones. These gifts are perfect for various occasions and carry deep spiritual meaning.` :
               `${title} is a unique spiritual product with deep cultural and metaphysical significance.`}
            </Typography>
          </Box>
        );
      
      case 'How to Wear':
      case 'How to Use':
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              {selectedNavItem} {title}
            </Typography>
            <Typography variant="body1" paragraph>
              {isGemstone ? `For optimal benefits, ${title} should be worn on the index finger of the right hand. It should be set in gold or silver and should touch the skin directly. The best time to wear it is during Shukla Paksha (waxing moon) on a Thursday morning after proper purification rituals.` :
               isRudraksha ? `${title} should be worn after proper purification and energization. It can be worn as a necklace, bracelet, or pendant. The beads should be regularly cleaned and energized with mantras for maximum benefits.` :
               isMala ? `${title} should be held in the right hand while chanting mantras. The beads should be rotated clockwise with the thumb and middle finger, starting from the guru bead (meru). Maintain a peaceful environment and focus on your intention.` :
               isBracelet ? `${title} should be worn on the left wrist for receiving energy and on the right wrist for giving energy. Ensure it fits comfortably without being too tight or loose. Remove during bathing and strenuous activities.` :
               `Choose the appropriate gift based on the occasion and recipient's preferences. Consider personalization options for a more meaningful gift.`}
            </Typography>
          </Box>
        );
      
      case 'Benefits':
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              Benefits of {title}
            </Typography>
            <Typography variant="body1" paragraph>
              {isGemstone ? `${title} is believed to bring wealth, prosperity, wisdom, and good health. It enhances confidence, improves decision-making abilities, and brings harmony in relationships. It also provides protection against negative energies and promotes spiritual growth.` :
               isRudraksha ? `${title} offers protection from negative energies, enhances concentration, reduces stress, and promotes spiritual awakening. It balances the chakras, improves health, and brings peace and prosperity to the wearer.` :
               isMala ? `${title} helps in concentration during meditation, reduces stress and anxiety, enhances spiritual growth, and brings peace of mind. Different malas offer specific benefits based on their materials and design.` :
               isBracelet ? `${title} provides protection from negative energies, enhances specific qualities based on the gemstone or material, brings good luck, and serves as a constant reminder of spiritual intentions.` :
               `${title} brings blessings, positive energy, and good fortune to both the giver and receiver. It strengthens relationships and creates memorable spiritual connections.`}
            </Typography>
          </Box>
        );
      
      case 'Types':
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              Types of {title}
            </Typography>
            <Typography variant="body1" paragraph>
              {isGemstone ? `${title} comes in various grades based on color, clarity, cut, and carat weight. The most valuable stones are those with deep, vibrant colors and high clarity. Common types include natural, heated, and synthetic varieties.` :
               isRudraksha ? `${title} is classified by the number of mukhis (faces or clefts) on the bead, ranging from 1 to 21 mukhis. Each mukhi has different spiritual significance and benefits. The most common are 5 and 6 mukhi rudrakshas.` :
               isMala ? `${title} comes in various types based on materials: rudraksha malas, gemstone malas, tulsi malas, sandalwood malas, and seed malas. Each type has specific spiritual properties and uses.` :
               isBracelet ? `${title} includes various styles: gemstone bracelets, rudraksha bracelets, metal bracelets, beaded bracelets, and charm bracelets. Each style offers different aesthetic and spiritual benefits.` :
               `${title} includes various options: spiritual gift sets, personalized gifts, corporate gifts, festival gifts, and customized gift boxes. Each type is suitable for different occasions and recipients.`}
            </Typography>
          </Box>
        );
      
      case 'Care Guide':
      case 'Clean & Care':
      case 'Care & Cleaning':
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              How to Care for {title}
            </Typography>
            <Typography variant="body1" paragraph>
              {isGemstone ? `Clean ${title} with mild soap and lukewarm water using a soft cloth. Avoid harsh chemicals, ultrasonic cleaners, and extreme temperatures. Store separately to prevent scratching. Recharge periodically by placing in moonlight or sunlight.` :
               isRudraksha ? `Clean ${title} with a soft dry cloth. Avoid water, chemicals, and perfume. Store in a dry place. Energize regularly by chanting mantras. Remove during bathing, swimming, or strenuous activities.` :
               isMala ? `Clean ${title} with a soft dry cloth. Store in a clean, dry place away from direct sunlight. Avoid water and chemicals. Restring periodically if beads become loose.` :
               isBracelet ? `Clean ${title} with a soft cloth. Avoid water, chemicals, and perfume. Remove during bathing, swimming, or sleeping. Store in a jewelry box or soft pouch.` :
               `Store ${title} in a clean, dry place. Keep away from direct sunlight and moisture. Follow specific care instructions for different gift items.`}
            </Typography>
          </Box>
        );
      
      case 'FAQs':
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              Frequently Asked Questions about {title}
            </Typography>
            <Typography variant="body1" paragraph>
              {isGemstone ? `Common questions about ${title} include: How to identify genuine stones? What is the ideal weight? Which metal should be used for setting? How to cleanse and recharge the gemstone? What are the contraindications?` :
               isRudraksha ? `Common questions about ${title} include: How to identify authentic beads? What is the significance of different mukhis? How to energize and maintain them? Can anyone wear them? What are the specific benefits?` :
               isMala ? `Common questions about ${title} include: What is the significance of bead count? How to choose the right mala? How to use it properly? How to cleanse and store it? What are the different materials available?` :
               isBracelet ? `Common questions about ${title} include: How to choose the right size? How to maintain it? What are the specific benefits of different materials? Can it be worn daily? How to cleanse and recharge it?` :
               `Common questions about ${title} include: What are the best occasions for gifting? How to personalize gifts? What is the delivery time? Are customization options available? What is the return policy?`}
            </Typography>
          </Box>
        );
      
      default:
        return (
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom color="primary">
              {selectedNavItem} - {title}
            </Typography>
            <Typography variant="body1" paragraph>
              Content for {selectedNavItem} section about {title} will be displayed here. This section provides detailed information about this specific aspect of the product.
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', pb: 8 }}>
      {/* Hero Section */}
      <Box sx={{ position: 'relative', height: { xs: 200, md: 300 }, bgcolor: 'primary.main', mb: 3, overflow: 'hidden' }}>
        <Box 
          component="img"
          src={categoryInfo?.image || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200"} 
          alt={title} 
          sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }}
        />
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Typography variant="overline" sx={{ letterSpacing: 4, mb: 1, color: 'secondary.main', fontSize: { xs: '0.7rem', md: '1rem' } }}>Exclusive Collection</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' } }}>{title}</Typography>
        </Box>
      </Box>

      {/* Navigation Line - Tab-style navigation */}
      {navItems.length > 0 && (
        <Container maxWidth="lg">
          <Box sx={{ 
            py: 2, 
            mb: 4, 
            borderBottom: 2, 
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            '&::-webkit-scrollbar': {
              height: 4,
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#ccc',
              borderRadius: 2,
            }
          }}>
            {navItems.map((item) => (
              <Button 
                key={item}
                onClick={() => handleNavClick(item)}
                sx={{ 
                  textTransform: 'none',
                  fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' },
                  fontWeight: selectedNavItem === item ? 'bold' : 500,
                  py: 1.5,
                  px: 2,
                  minWidth: 'auto',
                  mx: 0.5,
                  color: selectedNavItem === item ? 'primary.main' : 'text.secondary',
                  position: 'relative',
                  borderRadius: 0,
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -2,
                    left: 0,
                    right: 0,
                    height: 2,
                    backgroundColor: selectedNavItem === item ? 'primary.main' : 'transparent',
                    transition: 'background-color 0.3s'
                  },
                  '&:hover': {
                    backgroundColor: 'transparent',
                    color: 'primary.main',
                  }
                }}
              >
                {item}
              </Button>
            ))}
          </Box>
        </Container>
      )}

      <Container maxWidth="lg">
        {/* Content Section - Updates when nav item changes */}
        <Box sx={{ 
          mb: 6, 
          p: { xs: 2, md: 4 }, 
          bgcolor: 'background.paper', 
          borderRadius: 2,
          
          minHeight: 300,
          transition: 'all 0.3s ease'
        }}>
          {renderContent()}
        </Box>

        {/* Products Section */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, pb: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary" fontWeight="bold">{products.length} Products Found</Typography>
          <Button color="inherit" endIcon={<ChevronDown size={16} />}>Sort By</Button>
        </Box>

        {products.length > 0 ? (
          <Grid container spacing={{ xs: 2, md: 4 }}>
            {products.map(product => (
              <Grid item xs={6} sm={6} lg={3} key={product.id}>
                <ProductCard product={product} addToCart={addToCart} onQuickView={onQuickView} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" color="text.secondary" paragraph>No products found.</Typography>
            <Button component={RouterLink} to="/" variant="text">Back to Home</Button>
          </Box>
        )}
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
     if(product) setSelectedImage(product.image);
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
                       <Typography variant="h4" fontWeight="bold" sx={{fontSize: '1.35rem'}}>₹{product.price.toLocaleString()}</Typography>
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
                                        <TableCell sx={{ color: 'text.secondary', borderBottom: i === specs.length -1 ? 'none' : undefined }}>{spec.label}</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 'bold', color: 'primary.main', borderBottom: i === specs.length -1 ? 'none' : undefined }}>{spec.value}</TableCell>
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
                                <ProductCard product={p} addToCart={addToCart} onQuickView={onQuickView} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}
       </Container>
    </Box>
  );
};

// 4. CART PAGE
const CartPage: React.FC<{ cartItems: CartItem[], updateQty: (id: string, qty: number) => void, removeItem: (id: string) => void }> = ({ cartItems, updateQty, removeItem }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
        <Typography variant="h3" gutterBottom sx={{ mb: 4, fontSize: { xs: '2rem', md: '3rem' } }}>Shopping Bag</Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Stack spacing={3}>
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent sx={{ display: 'flex', gap: { xs: 2, md: 3 }, p: { xs: 2, md: 3 } }}>
                    <Avatar src={item.image} variant="rounded" sx={{ width: { xs: 80, md: 100 }, height: { xs: 80, md: 100 } }} />
                    <Box sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>{item.name}</Typography>
                        <IconButton color="error" onClick={() => removeItem(item.id)} size="small"><Trash2 size={18} /></IconButton>
                      </Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>{item.purity} {item.metal}</Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, gap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                          <IconButton size="small" onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}><Minus size={14} /></IconButton>
                          <Typography sx={{ px: 2 }}>{item.quantity}</Typography>
                          <IconButton size="small" onClick={() => updateQty(item.id, item.quantity + 1)}><Plus size={14} /></IconButton>
                        </Box>
                        <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' }, alignSelf: { xs: 'flex-end', sm: 'auto' } }}>₹{(item.price * item.quantity).toLocaleString()}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h5" gutterBottom>Order Summary</Typography>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography>Subtotal</Typography>
                  <Typography fontWeight="bold">₹{total.toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography>Shipping</Typography>
                  <Typography color="success.main">Free</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                  <Typography variant="h6">Total</Typography>
                  <Typography variant="h6" color="primary">₹{total.toLocaleString()}</Typography>
                </Box>
                <Button component={RouterLink} to="/checkout" variant="contained" fullWidth size="large">Proceed to Checkout</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

// 5. CHECKOUT PAGE
const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/order-success');
  };

  return (
    <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: 'grey.50', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h3" gutterBottom sx={{ mb: 4, textAlign: 'center', fontSize: { xs: '2rem', md: '3rem' } }}>Checkout</Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={7}>
              <Card sx={{ mb: 4 }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h6" gutterBottom>Shipping Address</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}><TextField fullWidth label="First Name" required size="small" /></Grid>
                    <Grid item xs={6}><TextField fullWidth label="Last Name" required size="small" /></Grid>
                    <Grid item xs={12}><TextField fullWidth label="Address" required size="small" /></Grid>
                    <Grid item xs={6}><TextField fullWidth label="City" required size="small" /></Grid>
                    <Grid item xs={6}><TextField fullWidth label="Zip Code" required size="small" /></Grid>
                  </Grid>
                </CardContent>
              </Card>
              <Card>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h6" gutterBottom>Payment</Typography>
                  <Stack spacing={2}>
                    <TextField fullWidth label="Card Number" required size="small" />
                    <Grid container spacing={2}>
                      <Grid item xs={6}><TextField fullWidth label="Expiry Date" required size="small" /></Grid>
                      <Grid item xs={6}><TextField fullWidth label="CVV" required size="small" /></Grid>
                    </Grid>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={5}>
              <Card sx={{ position: { md: 'sticky' }, top: 100 }}>
                 <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography variant="h6" gutterBottom>Order Summary</Typography>
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                       <Typography>Items Total</Typography>
                       <Typography>₹85,000</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                       <Typography>Shipping</Typography>
                       <Typography color="success.main">Free</Typography>
                    </Box>
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                       <Typography variant="h6">Total</Typography>
                       <Typography variant="h6" color="primary">₹85,000</Typography>
                    </Box>
                    <Button type="submit" variant="contained" fullWidth size="large">Place Order</Button>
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
const OrderSuccessPage: React.FC = () => (
  <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
     <Avatar sx={{ width: 80, height: 80, bgcolor: 'success.light', color: 'success.main', mx: 'auto', mb: 3 }}>
        <Check size={40} />
     </Avatar>
     <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3.75rem' } }}>Order Confirmed!</Typography>
     <Typography color="text.secondary" paragraph>
        Thank you for choosing Lumière. Your order #LUM-8821 has been placed successfully and will be shipped soon.
     </Typography>
     <Button component={RouterLink} to="/" variant="contained" size="large" sx={{ mt: 4 }}>Continue Shopping</Button>
  </Container>
);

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
  const isAuthPage = location.pathname === '/sign-up';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAuthPage && <Header cartCount={cartCount} />}

      <Box
        component="main"
        sx={{ flexGrow: 1, pt: isAuthPage ? 0 : { xs: 7, md: 17 } }}
      >
        {children}
      </Box>

      {!isAuthPage && <TrustBanner />}
      {!isAuthPage && <Footer />}
    </Box>
  );
};


const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);



  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      return existing ? prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => setCartItems(prev => prev.filter(item => item.id !== id));
  const updateQty = (id: string, qty: number) => setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  return (
    <ThemeProvider theme={theme}>
      
      <CssBaseline />
      
  <BrowserRouter>
  <ScrollToTop />

  <AppLayout cartCount={cartCount}>
    <Routes>
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/" element={<HomePage addToCart={addToCart} onQuickView={handleQuickView} />} />
      <Route path="/category/:slug" element={<CategoryPage addToCart={addToCart} onQuickView={handleQuickView} />} />
      <Route path="/product/:id" element={<ProductPage addToCart={addToCart} onQuickView={handleQuickView} />} />
      <Route path="/cart" element={<CartPage cartItems={cartItems} updateQty={updateQty} removeItem={removeFromCart} />} />
      <Route path="/checkout" element={<CheckoutPage />} />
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
    product={quickViewProduct}
    isOpen={!!quickViewProduct}
    onClose={() => setQuickViewProduct(null)}
    addToCart={addToCart}
  />
</BrowserRouter>


    </ThemeProvider>
  );
};

export default App;