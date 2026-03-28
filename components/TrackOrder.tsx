import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  StepConnector,
  stepConnectorClasses,
  Button,
  useTheme,
  alpha,
  Tooltip,
  IconButton
} from '@mui/material';
import {
  CheckCircle,
  LocalShipping,
  Inventory2,
  ReceiptLong,
  Pending,
  ContentCopy,
  ArrowBack
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import DiamondLoader from '@/components/DiamondLoader';
import { BASE_URL } from '@/api'; // Ensure this path is correct

/* ================= TYPES ================= */

interface OrderStatus {
  status: string;
  created_at: string;
  description?: string; // Optional: if your API returns a description
}

/* ================= STYLED COMPONENTS ================= */

// Custom Connector Line
const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderLeftWidth: 2,
    minHeight: 20,
  },
}));

/* ================= HELPERS ================= */

const formatDate = (date: string) => {
  return new Date(date).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Select icon and color based on status text
const getStatusConfig = (status: string) => {
  const s = status.toLowerCase();

  if (s.includes('update'))
  return { icon: <Pending />, color: 'warning' as const, label: 'Updating' };

  if (s.includes('delivered') || s.includes('completed'))
    return { icon: <CheckCircle />, color: 'success' as const, label: 'Delivered' };

  if (s.includes('ship') || s.includes('dispatch') || s.includes('transit'))
    return { icon: <LocalShipping />, color: 'primary' as const, label: 'Shipped' };

  if (s.includes('pack') || s.includes('process'))
    return { icon: <Inventory2 />, color: 'info' as const, label: 'Processing' };

  if (s.includes('placed') || s.includes('confirmed'))
    return { icon: <ReceiptLong />, color: 'secondary' as const, label: 'Order Placed' };

  return { icon: <Pending />, color: 'warning' as const, label: 'Pending' };
};

/* ================= COMPONENT ================= */

const TrackOrder: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const theme = useTheme();

  const [timeline, setTimeline] = useState<OrderStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    if (!orderId) return;

    const fetchTimeline = async () => {
      const token = localStorage.getItem('authToken') || 'Guest'
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        setLoading(true);

        const formData = new FormData();
        formData.append('programType', 'orderTracking');
        formData.append('authToken', token);
        formData.append('orderId', orderId);

        const res = await fetch(`${BASE_URL}/ecom/order`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh', // ✅ API KEY
          },
          body: formData,
        });

        const result = await res.json();

        if (result?.success) {

          let apiTimeline: OrderStatus[] = [];

          if (Array.isArray(result?.data)) {
            apiTimeline = result.data;
          }

          // sort timeline
          apiTimeline.sort(
            (a, b) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()
          );

          // if API returned nothing
          if (apiTimeline.length === 0) {
            setTimeline([
              {
                status: "Order Placed Successfully",
                created_at: new Date().toISOString()
              },
              {
                status: "Updating",
                created_at: new Date().toISOString()
              }
            ]);
            return;
          }

          // otherwise add placed step
          const placedStep = {
            status: "Order Placed Successfully",
            created_at: apiTimeline[0]?.created_at
          };

          setTimeline([placedStep, ...apiTimeline]);
          setError(null);

        } else {
          setTimeline([
            {
              status: "Order Placed Successfully",
              created_at: new Date().toISOString()
            },
            {
              status: "Updating",
              created_at: new Date().toISOString()
            }
          ]);
        }
      } catch (err) {
        console.error('Tracking Error:', err);
        setError('Network error. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTimeline();
  }, [orderId, navigate]);

  const handleCopyId = () => {
    if (orderId) navigator.clipboard.writeText(orderId);
  };

  const formatStatusText = (status: string) => {
  return status
    .replace(/_/g, ' ') // replace _ with space
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase()); // capitalize each word
};

  /* ================= LOADING STATE ================= */
  // if (loading) {
  //   return (
  //     <Box sx={{ minHeight: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
  //       <CircularProgress size={40} thickness={4} />
  //     </Box>
  //   );
  // }

  if (loading) {
    return (
      <DiamondLoader
        label="MEENAKSHI"
        text="Loading tracking details..."
        belowHeader
      />
    );
  }

  /* ================= ERROR / EMPTY STATE ================= */
  if (!timeline.length) {
    return (
      <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
          alt="No Data"
          style={{ width: 80, marginBottom: 20, opacity: 0.5 }}
        />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {error || 'No tracking information found.'}
        </Typography>
        <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  /* ================= MAIN UI ================= */
  // Determine active step. Assuming the last item in the array is the most current status.
  const activeStep = timeline.length - 1;

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      {/* HEADER SECTION */}
      <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 1, color: 'text.secondary' }}>
            Back to Orders
          </Button>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Track Order
          </Typography>
          <Box display="flex" alignItems="center" gap={1} mt={0.5}>
            <Typography variant="body1" color="text.secondary">
              Order ID: <strong>#{orderId}</strong>
            </Typography>
            <Tooltip title="Copy Order ID">
              <IconButton size="small" onClick={handleCopyId}>
                <ContentCopy fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      {/* TIMELINE CARD */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 4 },
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
          bgcolor: 'background.paper'
        }}
      >
        <Stepper
          activeStep={activeStep}
          orientation="vertical"
          connector={<ColorlibConnector />}
        >
          {timeline.map((item, index) => {
            const config = getStatusConfig(item.status);
            const isLast = index === timeline.length - 1;

            return (
              <Step key={index} expanded={true}>
                <StepLabel
                  StepIconComponent={() => (
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: isLast
                          ? alpha(theme.palette[config.color].main, 0.15)
                          : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100',
                        color: isLast
                          ? theme.palette[config.color].main
                          : theme.palette.text.disabled,
                        border: isLast ? `2px solid ${theme.palette[config.color].main}` : 'none',
                        zIndex: 1
                      }}
                    >
                      {React.cloneElement(config.icon, { fontSize: 'small' })}
                    </Box>
                  )}
                >
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight={isLast ? 700 : 500}
                      color={isLast ? 'text.primary' : 'text.secondary'}
                    >
                      {formatStatusText(item.status)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {formatDate(item.created_at)}
                    </Typography>
                  </Box>
                </StepLabel>

                <StepContent sx={{ borderLeft: '2px solid transparent' }}>
                  {/* Optional: If you had descriptions, they would go here. 
                      Empty Box ensures spacing consistency */}
                  <Box sx={{ mb: 2 }} />
                </StepContent>
              </Step>
            );
          })}
        </Stepper>
      </Paper>
    </Container>
  );
};

export default TrackOrder;