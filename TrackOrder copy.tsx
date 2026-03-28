import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Paper,
  TextField,
  LinearProgress,
  Alert,
  Avatar
} from '@mui/material';
import {
  Search,
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  ArrowRight,
  RefreshCw,
  Phone,
  Mail
} from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const TrackOrder: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  const sampleOrder = {
    id: 'MJ-45219',
    status: 'in-transit',
    items: [
      {
        name: '22K Gold Bridal Necklace Set',
        image:
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=400'
      },
      {
        name: 'Diamond Stud Earrings',
        image:
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400'
      }
    ],
    orderDate: 'June 05, 2024',
    estimatedDelivery: 'June 15, 2024',
    shippingAddress:
      'Flat 402, Shree Apartments, Pune, Maharashtra 411038',
    totalAmount: '₹2,45,800',
    trackingNumber: 'MJTRK98451236',
    carrier: 'Blue Dart',
    timeline: [
      { status: 'Order Placed', date: 'June 05, 2024', time: '11:10 AM', completed: true },
      { status: 'Processing', date: 'June 06, 2024', time: '03:30 PM', completed: true },
      { status: 'Quality Check', date: 'June 07, 2024', time: '01:00 PM', completed: true },
      { status: 'Dispatched', date: 'June 08, 2024', time: '05:45 PM', completed: true },
      { status: 'In Transit', date: 'June 09, 2024', time: '09:15 AM', completed: true },
      { status: 'Out for Delivery', date: 'June 15, 2024', time: 'Expected by 11:00 AM', completed: false },
      { status: 'Delivered', date: 'June 15, 2024', time: 'By 6:00 PM', completed: false }
    ],
    currentStatus: 'In Transit',
    currentLocation: 'Mumbai Sorting Facility',
    nextUpdate: 'Today by 8:00 PM'
  };

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTracking(true);

    setTimeout(() => {
      setOrderDetails(sampleOrder);
      setIsTracking(false);
    }, 1000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Order Placed':
      case 'Processing':
      case 'Quality Check':
      case 'Dispatched':
      case 'Delivered':
        return <CheckCircle size={20} color="#4CAF50" />;
      case 'In Transit':
        return <Truck size={20} color="#2196F3" />;
      case 'Out for Delivery':
        return <Package size={20} color="#FF9800" />;
      default:
        return <Clock size={20} color="#9E9E9E" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Transit':
        return '#2196F3';
      case 'Out for Delivery':
        return '#FF9800';
      default:
        return '#4CAF50';
    }
  };

  const getProgressValue = () => {
    if (!orderDetails) return 0;
    const completedSteps = orderDetails.timeline.filter(
      (step: any) => step.completed
    ).length;
    return (completedSteps / orderDetails.timeline.length) * 100;
  };

  return (
    <Box sx={{ bgcolor: 'white' }}>

      {/* ================= HERO ================= */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center'
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{
              letterSpacing: 3,
              color: 'secondary.main',
              fontWeight: 700,
              mb: 2,
              display: 'block'
            }}
          >
            TRACK YOUR ORDER
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Meenakshi Jewels Order Tracking
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 300,
              opacity: 0.9,
              lineHeight: 1.8,
              maxWidth: 800,
              mx: 'auto'
            }}
          >
            Track your precious jewelry order from our workshop to your doorstep
          </Typography>
        </Container>
      </Box>

      {/* ================= TRACK FORM ================= */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Paper sx={{ p: { xs: 4, md: 6 }, mb: 8 }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
            Track Your Jewelry Order
          </Typography>

          <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
            Enter your Meenakshi Jewels Order ID and registered email address to
            view live order updates.
          </Typography>

          <form onSubmit={handleTrackOrder}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Order ID"
                  placeholder="e.g. MJ-45219"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <Search size={20} style={{ marginRight: 8 }} />
                    )
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <Mail size={20} style={{ marginRight: 8 }} />
                    )
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={isTracking}
                  startIcon={
                    isTracking ? (
                      <RefreshCw className="animate-spin" />
                    ) : (
                      <Search />
                    )
                  }
                  sx={{ py: 2 }}
                >
                  {isTracking ? 'Tracking Order...' : 'Track Order'}
                </Button>
              </Grid>
            </Grid>
          </form>

          {isTracking && (
            <Box sx={{ mt: 4 }}>
              <LinearProgress />
              <Typography
                variant="body2"
                sx={{ mt: 2, textAlign: 'center', color: 'text.secondary' }}
              >
                Fetching your order details...
              </Typography>
            </Box>
          )}
        </Paper>

        {/* ================= ORDER DETAILS ================= */}
        {orderDetails && (
          <>
            <Paper sx={{ p: { xs: 4, md: 6 }, mb: 6 }}>
              <Typography variant="h4" sx={{ mb: 4, color: 'primary.main' }}>
                Order Summary
              </Typography>

              <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Order ID
                      </Typography>
                      <Typography variant="h6">{orderDetails.id}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Order Date
                      </Typography>
                      <Typography variant="h6">{orderDetails.orderDate}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Estimated Delivery
                      </Typography>
                      <Typography variant="h6" color="primary.main">
                        {orderDetails.estimatedDelivery}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Total Amount
                      </Typography>
                      <Typography variant="h6">{orderDetails.totalAmount}</Typography>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Alert severity="info" icon={<Clock />}>
                    Next update: {orderDetails.nextUpdate}
                  </Alert>
                </Grid>
              </Grid>
            </Paper>

            {/* ================= NEED HELP ================= */}
            <Paper sx={{ p: 4, bgcolor: 'grey.50' }}>
              <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
                Need Assistance?
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Stack direction="row" spacing={2}>
                    <Avatar sx={{ bgcolor: 'primary.main', color: 'white' }}>
                      <Phone size={20} />
                    </Avatar>
                    <Box>
                      <Typography fontWeight={600}>
                        Customer Care
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        +91 9XXXXXXXXX
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Stack direction="row" spacing={2}>
                    <Avatar sx={{ bgcolor: 'primary.main', color: 'white' }}>
                      <Mail size={20} />
                    </Avatar>
                    <Box>
                      <Typography fontWeight={600}>
                        Email Support
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        support@meenakshijewels.com
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              </Grid>

              <Button
                component={RouterLink}
                to="/contact"
                variant="contained"
                endIcon={<ArrowRight />}
                sx={{ mt: 3 }}
              >
                Contact Support
              </Button>
            </Paper>
          </>
        )}
      </Container>
    </Box>
  );
};

export default TrackOrder;
