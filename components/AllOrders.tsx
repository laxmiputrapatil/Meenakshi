import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Divider,
  Stack,
  Chip,
  Breadcrumbs,
  Link,
  Button,
  Avatar,
  Skeleton,
  useTheme,
  Paper,
  alpha
} from '@mui/material';
import {
  LocalShippingOutlined,
  ShoppingBagOutlined,
  ReceiptLong,
  Home as HomeIcon,
  Download,
  ChevronRight
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '@/api';
import DiamondLoader from '@/components/DiamondLoader';

/* ================= CONFIG ================= */
const PRODUCT_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

const DUMMY_IMAGE =
  'https://devpanel.online/meenakshi-jewels/ecom/public/assets/front-end/img/placeholder/placeholder-1-1.png'

/* ================= TYPES ================= */

interface ProductParsed {
  name: string;
  thumbnail?: string;
  image?: string;
  images?: string;
}

interface OrderItem {
  id: number;
  qty: number;
  price: number;
  product_details: string;
}

interface Order {
  id: number;
  order_amount: number;
  payment_status: string;
  order_status: string;
  payment_method: string;
  created_at: string;
  order_details: OrderItem[];
  invoice_url?: string;
  shipping_cost?: number;
}

/* ================= HELPERS ================= */

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

const getOrderStatusColor = (status: string) => {
  const s = status?.toLowerCase() || '';
  if (s === 'delivered') return 'success';
  if (s.includes('ship') || s.includes('dispatch')) return 'info';
  if (s.includes('process') || s.includes('confirm')) return 'warning';
  if (s.includes('cancel')) return 'error';
  return 'default';
};

const getPaymentStatusColor = (status: string) => {
  const s = status?.toLowerCase() || '';
  if (s === 'paid') return 'success';
  if (s === 'pending') return 'warning';
  if (s === 'failed') return 'error';
  return 'default';
};

const getExpectedDeliveryDate = (createdAt: string, days = 5) => {
  const date = new Date(createdAt);
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

/* ================= ORDER CARD ================= */

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDelivered = order.order_status?.toLowerCase() === 'delivered';

  const parseProduct = (raw: any): ProductParsed => {
    try {
      if (!raw) return { name: 'Product' };
      if (typeof raw === 'object') return raw;
      let str = raw.trim();
      if ((str.startsWith('"') && str.endsWith('"')) || (str.startsWith("'") && str.endsWith("'"))) {
        str = str.slice(1, -1);
      }
      str = str
        .replace(/\\"/g, '"')
        .replace(/\\'/g, "'")
        .replace(/\\\\/g, '\\')
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\t/g, '\t');
      str = str.replace(/[\u0000-\u001F]+/g, '');
      return JSON.parse(str);
    } catch (err) {
      return { name: 'Product' };
    }
  };

  const subtotal = order.order_details.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  const deliveryCharge = order.shipping_cost || 0;

  const grandTotal = subtotal + deliveryCharge;
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 }, // Smaller padding on mobile
        mb: 3,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      {/* HEADER - Responsive Stack */}
      <Box
        display="flex"
        flexDirection={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        gap={2}
        mb={2}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <ReceiptLong fontSize="small" color="primary" />
            <Typography fontWeight={700}>
              Order #{order.id}
            </Typography>
          </Stack>

          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Placed on {formatDate(order.created_at)}
          </Typography>

          {!isDelivered && (
            <Typography
              variant="caption"
              sx={{ display: 'block', mt: 0.5 }}
              color="text.secondary"
            >
              Expected delivery by{' '}
              <strong>{getExpectedDeliveryDate(order.created_at)}</strong>
            </Typography>
          )}
        </Box>

        <Stack
          direction="row"
          spacing={1}
          sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}
        >
          <Chip
            label={order.order_status.toUpperCase()}
            color={getOrderStatusColor(order.order_status) as any}
            size="small"
          />
          <Chip
            label={order.payment_status.toUpperCase()}
            color={getPaymentStatusColor(order.payment_status) as any}
            size="small"
            variant="outlined"
          />
        </Stack>
      </Box>

      <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

      {/* ITEMS */}
      <Stack spacing={2}>
        {order.order_details.map(item => {
          const product = parseProduct(item.product_details);
          let productImage = '';
          if (product.thumbnail) productImage = `${PRODUCT_IMAGE_BASE}${product.thumbnail}`;
          else if (product.image) productImage = `${PRODUCT_IMAGE_BASE}${product.image}`;
          else if (product.images) {
            try {
              let imgs: any = product.images;
              if (typeof imgs === 'string') imgs = JSON.parse(imgs);
              if (Array.isArray(imgs) && imgs[0]?.image_name) productImage = `${PRODUCT_IMAGE_BASE}${imgs[0].image_name}`;
            } catch { }
          }

          return (
            <Box key={item.id} display="flex" alignItems="center" gap={2}>
              <Avatar
                variant="rounded"
                src={productImage || DUMMY_IMAGE}
                sx={{
                  width: { xs: 56, sm: 48 }, // Larger avatar on mobile for visibility
                  height: { xs: 56, sm: 48 },
                  bgcolor: alpha(theme.palette.primary.main, 0.05)
                }}
              >
                {!productImage && <ShoppingBagOutlined fontSize="small" color="primary" />}
              </Avatar>

              <Box
                flex={1}
                display="flex"
                flexDirection="column"
              >
                <Typography fontWeight={600} variant="body2" sx={{ fontSize: { xs: '0.85rem', sm: '0.875rem' } }}>
                  {product.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Qty {item.qty} × ₹{item.price.toLocaleString('en-IN')}
                </Typography>

                {/* ✅ DELIVERY CHARGES (only once for first item) */}
                {item.id === order.order_details[0].id && deliveryCharge > 0 && (
                  <Typography variant="caption" color="text.secondary">
                    Delivery: ₹{deliveryCharge.toLocaleString('en-IN')}
                  </Typography>
                )}

              </Box>

              <Typography fontWeight={700} sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                ₹{(item.qty * item.price).toLocaleString('en-IN')} /-
              </Typography>
            </Box>
          );
        })}
      </Stack>


      <Divider sx={{ my: 2 }} />

      {/* FOOTER - Button Grid for Mobile */}
      <Box
        display="flex"
        flexDirection={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        gap={2}
      >
        <Typography
          fontWeight={800}
          color="primary"
          variant="h6"
          sx={{ textAlign: { xs: 'center', sm: 'left' } }}
        >
          ₹{grandTotal.toLocaleString('en-IN')} /-
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
        >
          {/* Action buttons stack on mobile, horizontal on desktop */}
          <Stack direction="row" spacing={1} flex={1}>
            <Button
              fullWidth
              size="medium"
              variant="outlined"
              startIcon={<LocalShippingOutlined />}
              onClick={() => navigate(`/track-order/${order.id}`)}
              sx={{ borderRadius: 2 }}
            >
              Track
            </Button>

            <Button
              fullWidth
              size="medium"
              variant="outlined"
              startIcon={<Download />}
              onClick={() => navigate(`/invoice/${order.id}`)}
              sx={{ borderRadius: 2 }}
            >
              Invoice
            </Button>

          </Stack>

          <Button
            fullWidth
            size="medium"
            variant="contained"
            endIcon={<ChevronRight />}
            onClick={() => navigate(`/orders/${order.id}`)}
            sx={{ borderRadius: 2, py: { xs: 1, sm: 0.5 } }}
          >
            Details
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

/* ================= MAIN ================= */

const AllOrders: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const formData = new FormData();
        formData.append('programType', 'orderHistory');
        formData.append('authToken', authToken);

        const res = await fetch(`${BASE_URL}/ecom/order`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
          },
          body: formData,
        });

        const result = await res.json();
        if (result?.success && Array.isArray(result?.data?.orders)) {
          const mappedOrders: Order[] = result.data.orders.map((o: any) => ({
            ...o.order,
            order_details: o.order_details,
            shipping_cost: Number(o.order.shipping_cost || 0),
          }));

          mappedOrders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
          setOrders(mappedOrders);
        }
      } catch (err) {
        console.error('Order fetch failed:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 }, px: { xs: 1.5, sm: 2 } }}>
      <Breadcrumbs sx={{ mb: 3, '& .MuiBreadcrumbs-ol': { flexWrap: 'nowrap', overflow: 'hidden' } }}>
        <Link
          underline="hover"
          onClick={() => navigate('/')}
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        >
          <HomeIcon fontSize="small" sx={{ mr: 0.5 }} /> Home
        </Link>
        <Typography color="text.primary" sx={{ whiteSpace: 'nowrap' }}>My Orders</Typography>
      </Breadcrumbs>

      {loading ? (
        <DiamondLoader label="MEENAKSHI" text="Loading your orders..." belowHeader />
      ) : orders.length === 0 ? (
        <Box textAlign="center" py={10}>
          <ShoppingBagOutlined sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">No orders found</Typography>
          <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/')}>Shop Now</Button>
        </Box>
      ) : (
        orders.map(order => <OrderCard key={order.id} order={order} />)
      )}
    </Container>
  );
};

export default AllOrders;