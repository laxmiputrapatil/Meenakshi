import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  useTheme
} from '@mui/material';
import { ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../types';

/* ===========================
   BASE URL
=========================== */
// const BASE_URL = 'http://localhost:3012';
const BASE_URL = 'http://192.168.1.103:3012';

interface ApiProduct {
  id: number;
  name: string;
  slug: string;
  unit_price: number;
  thumbnail: string;
  images: string;
  categoryName: string;
  subCategoryName: string | null;
}

interface CategoryInfo {
  name: string;
  image: string;
  description: string;
}

const CategoryPage: React.FC<{ addToCart: (p: Product) => void, onQuickView: (p: Product) => void }> = ({ addToCart, onQuickView }) => {
  const { slug } = useParams<{ slug: string }>();
  const [selectedNavItem, setSelectedNavItem] = useState<string>('About');
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryInfo, setCategoryInfo] = useState<CategoryInfo | null>(null);
  const [loading, setLoading] = useState(true);

  // Define navigation items for different categories
  const getNavItemsForCategory = () => {
    if (!slug) return [];
    
    const categoryLower = slug.toLowerCase();
    
    switch(categoryLower) {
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

  /* ===========================
     FETCH CATEGORIES FROM API
  ============================ */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/public/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            programType: 'getCategoryDetails'
          })
        });

        const result = await response.json();
        
        if (result.success && Array.isArray(result.data)) {
          // Find the current category from API data
          const currentCategory = result.data.find((cat: any) => 
            cat.slug?.toLowerCase() === slug?.toLowerCase() || 
            cat.name?.toLowerCase().replace(/\s+/g, '-') === slug?.toLowerCase()
          );
          
          if (currentCategory) {
            setCategoryInfo({
              name: currentCategory.name,
              image: currentCategory.image ? `${BASE_URL}/uploads/${currentCategory.image}` : "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200",
              description: currentCategory.description || `${currentCategory.name} collection`
            });
          } else {
            // Fallback if category not found
            setCategoryInfo({
              name: slug ? slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ') : 'Collection',
              image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200",
              description: "Browse our exclusive collection"
            });
          }
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, [slug]);

  /* ===========================
     FETCH PRODUCTS FOR CATEGORY/SUBCATEGORY
  ============================ */
  useEffect(() => {
    const fetchProducts = async () => {
      if (!slug) return;
      
      setLoading(true);
      try {
        // First, get all products
        const response = await fetch(`${BASE_URL}/api/public/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            programType: 'getProductDetails'
          })
        });

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const allProducts: Product[] = result.data.map(
            (item: ApiProduct) => {
              const images = JSON.parse(item.images || '[]');

              return {
                id: item.id,
                name: item.name,
                slug: item.slug,
                price: item.unit_price,
                image: item.thumbnail
                  ? `${BASE_URL}/uploads/${item.thumbnail}`
                  : images[0]
                  ? `${BASE_URL}/uploads/${images[0].image_name}`
                  : '',
                category: item.categoryName,
                subCategory: item.subCategoryName
              };
            }
          );

          // Filter products based on slug
          let filteredProducts = allProducts;
          
          // Check if slug matches a main category
          const mainCategories = ['gemstones', 'rudraksha', 'mala', 'bracelets', 'gifts'];
          const slugLower = slug.toLowerCase();
          
          if (mainCategories.includes(slugLower)) {
            // Filter by main category
            filteredProducts = allProducts.filter(p => 
              p.category.toLowerCase() === slugLower
            );
          } else {
            // Check if slug matches a product slug
            const exactProduct = allProducts.find(p => p.slug.toLowerCase() === slugLower);
            
            if (exactProduct) {
              // If exact product slug, show products from same category
              filteredProducts = allProducts.filter(p => 
                p.category.toLowerCase() === exactProduct.category.toLowerCase()
              );
            } else {
              // Try to match with subcategory
              filteredProducts = allProducts.filter(p => 
                p.subCategory?.toLowerCase().replace(/\s+/g, '-') === slugLower
              );
              
              // If no subcategory match, show all products
              if (filteredProducts.length === 0) {
                filteredProducts = allProducts;
              }
            }
          }

          setProducts(filteredProducts);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]);

  const navItems = getNavItemsForCategory();
  const title = categoryInfo ? categoryInfo.name : slug ? slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ') : 'Collection';

  // Function to handle navigation item click
  const handleNavClick = (item: string) => {
    setSelectedNavItem(item);
  };

  // Function to render content based on selected navigation item
  const renderContent = () => {
    const isGemstone = slug?.toLowerCase() === 'gemstones';
    const isRudraksha = slug?.toLowerCase() === 'rudraksha';
    const isMala = slug?.toLowerCase() === 'mala';
    const isBracelet = slug?.toLowerCase() === 'bracelets';
    const isGift = slug?.toLowerCase() === 'gifts';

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

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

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
                <ProductCard product={product} addToCart={addToCart} onQuickView={onQuickView} onClick={function (): void {
                  throw new Error('Function not implemented.');
                } } />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" color="text.secondary" paragraph>No products found in this category.</Typography>
            <Button href="/" variant="text">Back to Home</Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default CategoryPage;