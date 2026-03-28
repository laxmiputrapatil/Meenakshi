import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  Divider,
  Grid,
  Chip,
  Breadcrumbs,
  Link,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import DiamondLoader from '@/components/DiamondLoader';
import { BASE_URL } from '@/api';

/* ================= CONFIG ================= */

const PRODUCT_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/product/thumbnail/';

/* ================= TYPES ================= */

interface Address {
  contact_person_name?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

interface Order {
  id: number;
  payment_method: string;
  payment_status: string;
  order_amount: number;
  order_status: string;
  created_at: string;
  updated_at: string;
  order_type?: string;
  shipping_address_data?: Address | string | null;
  billing_address_data?: Address | string | null;
  shipping_cost?: number;
}

interface OrderItem {
  id: number;
  qty: number;
  price: number;
  productName: string;      // ✅ Direct field from API
  thumbnail: string;         // ✅ Direct field from API
  product_details?: any;     // Keep for fallback
}

/* ================= HELPERS ================= */

const formatDate = (date: string) =>
  new Date(date).toLocaleString('en-IN');

const InfoRow = ({ label, value }: { label: string; value?: any }) => {
  if (!value) return null;

  return (
    <Grid item xs={12} sm={6}>
      <Box display="flex" gap={1}>
        <Typography fontWeight={600}>{label}:</Typography>
        <Typography>{String(value)}</Typography>
      </Box>
    </Grid>
  );
};

// 🔥 Simple JSON parser for address data
const parseJSON = (val: any): any => {
  if (!val) return null;
  if (typeof val === 'object') return val;
  if (typeof val !== 'string') return null;

  try {
    return JSON.parse(val);
  } catch {
    return null;
  }
};

// ✅ Normalize address
const parseAddress = (orderData: any): Address => {
  // Try parsing shipping_address_data first
  const shippingAddress = parseJSON(orderData.shipping_address_data);
  if (shippingAddress) return shippingAddress;

  // Try parsing billing_address_data
  const billingAddress = parseJSON(orderData.billing_address_data);
  if (billingAddress) return billingAddress;

  // Fallback to flat fields
  return {
    contact_person_name: orderData.name,
    phone: orderData.phone,
    email: orderData.email,
    address: orderData.address,
    city: orderData.city,
    state: orderData.state,
    zip: orderData.zip,
    country: orderData.country,
  };
};

/* ================= COMPONENT ================= */

const OrderHistory: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authToken = localStorage.getItem('authToken') || 'Guest'
    if (!authToken) {
      navigate('/login');
      return;
    }

    if (!orderId) return;

    const fetchOrderOverview = async () => {
      try {
        const formData = new FormData();
        formData.append('programType', 'getOrderOverview');
        formData.append('authToken', authToken);
        formData.append('orderId', orderId);

        const res = await fetch(`${BASE_URL}/ecom/order`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
          },
          body: formData,
        });

        const result = await res.json();
        console.log('ORDER OVERVIEW RESPONSE:', result);

        // 🔥 Check if data is an array
        if (result?.success && Array.isArray(result.data)) {
          // Find the matching order
          const orderData = result.data.find(
            (o: any) => String(o.id) === String(orderId)
          );

          if (!orderData) {
            console.error('Order not found');
            setOrder(null);
            setItems([]);
            return;
          }

          console.log('✅ Found order data:', orderData);

          // Parse address
          const normalizedAddress = parseAddress(orderData);

          // Set order with parsed address
          setOrder({
            ...orderData,
            shipping_address_data: normalizedAddress,
            shipping_cost: Number(orderData.shipping_cost || 0),
          });

          // ✅ Use order_details directly - no parsing needed!
          if (orderData.order_details && Array.isArray(orderData.order_details)) {
            console.log('✅ Order items:', orderData.order_details);
            setItems(orderData.order_details);
          } else {
            setItems([]);
          }
        }
      } catch (err) {
        console.error('Order overview error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderOverview();
  }, [orderId, navigate]);

  // if (loading) {
  //   return (
  //     <Container sx={{ py: 4 }}>
  //       <Typography>Loading order details...</Typography>
  //     </Container>
  //   );
  // }
if (loading) {
  return (
    <DiamondLoader
      label="MEENAKSHI"
      text="Loading order details..."
      belowHeader
    />
  );
}

  if (!order) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography>No order found</Typography>
      </Container>
    );
  }

  const address = (order.shipping_address_data || {}) as Address;

  const subtotal = items.reduce(
  (sum, item) => sum + item.qty * item.price,
  0
);

const deliveryCharge = order.shipping_cost || 0;
const grandTotal = subtotal + deliveryCharge;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={2}>
        Order Overview
      </Typography>

      <Breadcrumbs sx={{ mb: 3 }}>
        <Link underline="hover" component="button" onClick={() => navigate('/')}>
          Home
        </Link>
        <Link underline="hover" component="button" onClick={() => navigate('/orders')}>
          My Orders
        </Link>
        <Typography color="text.primary">Order #{order.id}</Typography>
      </Breadcrumbs>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        {/* HEADER */}
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography fontWeight={700}>Order #{order.id}</Typography>

          <Stack direction="row" spacing={1}>
            <Chip label={order.order_status.toUpperCase()} color="warning" size="small" />
            <Chip
              label={order.payment_status.toUpperCase()}
              color="success"
              size="small"
              variant="outlined"
            />
          </Stack>
        </Box>

        <Typography variant="caption" color="text.secondary">
          Created on {formatDate(order.created_at)}
        </Typography>

        {/* PERSONAL INFO */}
        <Divider sx={{ my: 2 }} />
        <Typography fontWeight={600} mb={1}>
          Personal Information
        </Typography>

        <Grid container spacing={1.5}>
          <InfoRow label="Name" value={address.contact_person_name} />
          <InfoRow label="Phone" value={address.phone} />
          <InfoRow label="Email" value={address.email} />
          <InfoRow label="Address" value={address.address} />
          <InfoRow label="City" value={address.city} />
          <InfoRow label="State" value={address.state} />
          <InfoRow label="Zip" value={address.zip} />
          <InfoRow label="Country" value={address.country} />
        </Grid>

        {/* ORDER INFO */}
        <Divider sx={{ my: 2 }} />
        <Typography fontWeight={600} mb={1}>
          Order Information
        </Typography>

        <Grid container spacing={1.5}>
  <InfoRow label="Payment Method" value={order.payment_method} />
  <InfoRow label="Payment Status" value={order.payment_status} />
  <InfoRow label="Order Amount" value={`₹${subtotal.toLocaleString('en-IN')}`} />
  
  {/* ✅ ADD DELIVERY */}
  {deliveryCharge > 0 && (
    <InfoRow
      label="Delivery Charges"
      value={`₹${deliveryCharge.toLocaleString('en-IN')}`}
    />
  )}

  {/* ✅ GRAND TOTAL */}
  <InfoRow
    label="Grand Total"
    value={`₹${grandTotal.toLocaleString('en-IN')}`}
  />

  <InfoRow label="Order Status" value={order.order_status} />
  <InfoRow label="Order Type" value={order.order_type} />
  <InfoRow label="Created At" value={formatDate(order.created_at)} />
  <InfoRow label="Updated At" value={formatDate(order.updated_at)} />
</Grid>

        {/* ITEMS */}
        <Divider sx={{ my: 2 }} />
        <Typography fontWeight={600} mb={1}>
          Item Information
        </Typography>

        {items.length === 0 && (
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            No items found in this order
          </Typography>
        )}

        <Stack spacing={2}>
          {items.map((item) => {
            // ✅ Use direct fields from API
            const productName = item.productName || 'Unnamed Product';
            const thumbnail = item.thumbnail;

            // Build image URL
            const imageUrl = thumbnail ? `${PRODUCT_IMAGE_BASE}${thumbnail}` : '';

            console.log('🎯 Item:', item.id, 'Name:', productName, 'Image:', imageUrl);

            return (
              <Box
                key={item.id}
                display="flex"
                alignItems="center"
                gap={2}
                sx={{ 
                  p: 2, 
                  borderRadius: 2,
                  border: 1,
                  borderColor: 'divider',
                }}
              >
                {imageUrl ? (
                  <Box
                    component="img"
                    src={imageUrl}
                    alt={productName}
                    onError={(e) => {
                      console.error('❌ Image failed to load:', imageUrl);
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                    sx={{
                      width: 64,
                      height: 64,
                      objectFit: 'cover',
                      borderRadius: 1,
                      bgcolor: 'grey.100',
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 1,
                      bgcolor: 'grey.200',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      No Image
                    </Typography>
                  </Box>
                )}

                <Box flex={1}>
                  <Typography fontWeight={600}>
                    {productName}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Qty {item.qty} × ₹{item.price.toLocaleString('en-IN')}
                  </Typography>
                </Box>

                <Typography fontWeight={600}>
                  ₹{(item.qty * item.price).toLocaleString('en-IN')}
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </Paper>
    </Container>
  );
};

export default OrderHistory;