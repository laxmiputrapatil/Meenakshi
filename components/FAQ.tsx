import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Button,
  Stack,
  Grid
} from '@mui/material';
import {
  HelpCircle,
  Search,
  ChevronDown,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  Truck,
  RefreshCw,
  CreditCard
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const FAQs: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const faqCategories = [
    {
      title: 'Order & Shipping',
      icon: <Truck size={20} />,
      questions: [
        {
          q: 'How long does delivery take?',
          a: 'Standard delivery across India usually takes 5–7 business days. Express delivery (₹500) takes 2–3 business days. Delivery timelines may vary for made-to-order jewelry.'
        },
        {
          q: 'Is shipping free within India?',
          a: 'Yes. Meenakshi Jewels offers free standard shipping on all domestic orders with no minimum purchase.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order is shipped, you will receive a tracking link via SMS and email. You can also track your order from the Track Order page.'
        },
        {
          q: 'Do you offer international shipping?',
          a: 'Yes, we ship to select international destinations. International orders may be subject to customs duties and taxes as per local regulations.'
        },
        {
          q: 'Can I change my delivery address after placing an order?',
          a: 'Address changes are possible within 2 hours of order placement. Please contact our support team immediately for assistance.'
        }
      ]
    },
    {
      title: 'Returns & Exchange',
      icon: <RefreshCw size={20} />,
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 15-day return window from the date of delivery for eligible jewelry items, provided they are unused and in original condition.'
        },
        {
          q: 'Is return shipping free?',
          a: 'Yes, return pickup is free for domestic orders within India.'
        },
        {
          q: 'How long does it take to receive a refund?',
          a: 'Refunds are processed within 5–10 business days after the returned item passes our quality inspection.'
        },
        {
          q: 'Can I exchange my jewelry?',
          a: 'Yes, size exchanges for rings and style exchanges are available within 15 days, subject to eligibility.'
        },
        {
          q: 'Which items are not eligible for return?',
          a: 'Custom-made jewelry, engraved items, discounted products, and worn or damaged items are not eligible for return.'
        }
      ]
    },
    {
      title: 'Product & Purity',
      icon: <ShieldCheck size={20} />,
      questions: [
        {
          q: 'Is your gold BIS hallmarked?',
          a: 'Yes. All gold jewelry from Meenakshi Jewels is BIS hallmarked and certified for purity.'
        },
        {
          q: 'Are your diamonds certified?',
          a: 'Yes. Our diamonds come with IGI or GIA certification, depending on the product.'
        },
        {
          q: 'Are your diamonds ethically sourced?',
          a: 'Absolutely. All diamonds used by Meenakshi Jewels are conflict-free and responsibly sourced.'
        },
        {
          q: 'Do you make custom jewelry?',
          a: 'Yes. We specialize in custom bridal and personalized jewelry. The process typically takes 4–6 weeks.'
        },
        {
          q: 'What metals do you use?',
          a: 'We work with 18K and 22K gold, platinum, sterling silver, and certified diamonds and gemstones.'
        }
      ]
    },
    {
      title: 'Payment & Security',
      icon: <CreditCard size={20} />,
      questions: [
        {
          q: 'What payment options are available?',
          a: 'We accept UPI, debit/credit cards, net banking, EMI options, and Cash on Delivery for eligible orders.'
        },
        {
          q: 'Is COD available?',
          a: 'Yes, Cash on Delivery is available for orders under ₹50,000, subject to location.'
        },
        {
          q: 'Do you offer EMI?',
          a: 'Yes. Easy EMI options are available through select banks and payment providers.'
        },
        {
          q: 'Is my payment information safe?',
          a: 'Yes. All payments are processed via PCI-DSS compliant gateways with 256-bit SSL encryption.'
        },
        {
          q: 'Do you accept international cards?',
          a: 'Yes, international debit and credit cards are accepted for global orders.'
        }
      ]
    },
    {
      title: 'Care & Services',
      icon: <HelpCircle size={20} />,
      questions: [
        {
          q: 'How should I clean my jewelry?',
          a: 'We recommend using a soft cloth for daily care. For deeper cleaning, visit a Meenakshi Jewels store for professional service.'
        },
        {
          q: 'Do you offer free cleaning?',
          a: 'Yes. Complimentary jewelry cleaning is available at our stores.'
        },
        {
          q: 'Can rings be resized?',
          a: 'Yes. One free resize is offered for rings within the first year, subject to design limitations.'
        },
        {
          q: 'How often should jewelry be inspected?',
          a: 'We recommend a professional inspection every 6 months to ensure stone and clasp security.'
        },
        {
          q: 'What should I avoid while wearing jewelry?',
          a: 'Avoid exposure to chemicals, perfumes, water, and heavy physical activity.'
        }
      ]
    },
    {
      title: 'Account & Store Services',
      icon: <MessageCircle size={20} />,
      questions: [
        {
          q: 'Do I need an account to place an order?',
          a: 'No. You can checkout as a guest, but creating an account helps you track orders easily.'
        },
        {
          q: 'Is gift wrapping available?',
          a: 'Yes. Complimentary gift packaging is available on request.'
        },
        {
          q: 'Can I cancel my order?',
          a: 'Orders can be cancelled within 2 hours of placement. Please contact support immediately.'
        },
        {
          q: 'Do you help with jewelry insurance?',
          a: 'We can guide you on insuring your jewelry through trusted insurance partners.'
        },
        {
          q: 'How can I use store credit?',
          a: 'Store credit is automatically applied during checkout and visible in your account dashboard.'
        }
      ]
    }
  ];

  const filteredFAQs = faqCategories
    .map(category => ({
      ...category,
      questions: category.questions.filter(
        q =>
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(category => category.questions.length > 0);

  return (
    <Box sx={{ bgcolor: 'white' }}>
      {/* Hero */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: { xs: 8, md: 12 }, textAlign: 'center' }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ letterSpacing: 3, color: 'secondary.main', fontWeight: 700 }}>
            FAQs
          </Typography>
          <Typography variant="h2" sx={{ mb: 3, fontFamily: "'Playfair Display', serif" }}>
            Frequently Asked Questions
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Everything you need to know about Meenakshi Jewels
          </Typography>
        </Container>
      </Box>

      {/* Search */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Paper sx={{ p: 3 }}>
          <TextField
            fullWidth
            placeholder="Search your question..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <Search size={20} style={{ marginRight: 12 }} />
            }}
          />
        </Paper>
      </Container>

      {/* FAQ List */}
      <Container maxWidth="lg" sx={{ pb: 10 }}>
        {filteredFAQs.map((category, cIdx) => (
          <Box key={cIdx} sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', display: 'flex', gap: 2 }}>
              {category.icon}
              {category.title}
            </Typography>

            {category.questions.map((faq, fIdx) => (
              <Accordion
                key={fIdx}
                expanded={expanded === `${cIdx}-${fIdx}`}
                onChange={handleChange(`${cIdx}-${fIdx}`)}
              >
                <AccordionSummary expandIcon={<ChevronDown />}>
                  <Typography fontWeight={600}>{faq.q}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography color="text.secondary">{faq.a}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        ))}

        {/* Contact */}
        <Paper sx={{ p: 4, bgcolor: 'primary.light', textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Still Need Help?
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            <Grid item xs={12} md={4}>
              <Phone size={32} />
              <Typography>+91 98765 43210</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Mail size={32} />
              <Typography>support@meenakshijewels.com</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <MessageCircle size={32} />
              <Typography>Live Chat Available</Typography>
            </Grid>
          </Grid>

          <Button component={RouterLink} to="/contact" variant="contained" sx={{ mt: 4 }}>
            Contact Meenakshi Jewels
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default FAQs;
