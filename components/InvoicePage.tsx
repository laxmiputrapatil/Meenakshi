import React, { useEffect, useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  Divider,
  Grid,
  Button,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import DiamondLoader from '@/components/DiamondLoader';
import { BASE_URL } from '@/api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Logo from '../assets/mlogo.PNG';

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
  shipping_cost?: number;
}

interface OrderItem {
  id: number;
  qty: number;
  price: number;
  productName: string;
  thumbnail: string;
}

interface Company {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

/* ================= HELPERS ================= */

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-IN');

const formatPaymentMethod = (method: string) => {
  if (!method) return '';

  return method
    .replace(/_/g, ' ')              // replace _ with space
    .toLowerCase()                  // make all lowercase
    .replace(/\b\w/g, c => c.toUpperCase()); // capitalize first letters
};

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

const parseAddress = (orderData: any): Address => {
  const shippingAddress = parseJSON(orderData.shipping_address_data);
  if (shippingAddress) return shippingAddress;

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

const InvoicePage: React.FC = () => {
  const { orderId } = useParams();

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [company, setCompany] = useState<Company | null>(null);

  const invoiceRef = useRef<HTMLDivElement>(null);



  useEffect(() => {
    const authToken = localStorage.getItem('authToken') || 'Guest';
    if (!orderId) return;

    const fetchInvoice = async () => {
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
        console.log("rrr", result);

        if (result?.success && Array.isArray(result.data)) {
          const orderData = result.data.find(
            (o: any) => String(o.id) === String(orderId)
          );
          console.log("order:", orderData);

          if (!orderData) return;

          const normalizedAddress = parseAddress(orderData);

          setOrder({
            ...orderData,
            shipping_address_data: normalizedAddress,
            shipping_amount: Number(
              orderData.shipping_cost ||
              orderData.shipping_amount ||
              0
            ),
          });

          setItems(orderData.order_details || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const fetchCompany = async () => {
      try {
        const formData = new FormData();
        formData.append('programType', 'getCompanyDetails');
        formData.append('authToken', authToken);

        const res = await fetch(`${BASE_URL}/ecom/company`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
          },
          body: formData,
        });

        const result = await res.json();
        console.log("COMPANY:", result);
        if (result?.success && Array.isArray(result.data)) {
          const map: any = {};

          result.data.forEach((item: any) => {
            map[item.type] = item.value;
          });

          setCompany({
            name: map.company_name,
            phone: map.company_phone,
            email: map.company_email,
            address: map.shop_address,
          });
        }
      } catch (err) {
        console.error("Company fetch error:", err);
      }
    };

    fetchInvoice();
    fetchCompany();
  }, [orderId]);



  /* ================= PDF DOWNLOAD ================= */

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current) return;

    const canvas = await html2canvas(invoiceRef.current, {
      scale: 3, // better quality
      useCORS: true,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

    pdf.save(`Invoice-${order?.id}.pdf`);
  };

  if (loading) {
    return (
      <DiamondLoader
        label="MEENAKSHI"
        text="Generating Invoice..."
        belowHeader
      />
    );
  }

  if (!order) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography>No invoice found</Typography>
      </Container>
    );
  }

  const address = order.shipping_address_data as Address;

  const subtotal = items.reduce(
    (acc, item) => acc + item.qty * item.price,
    0
  );
  const deliveryCharge = order.shipping_cost || 0;

  const grandTotal = subtotal + deliveryCharge;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>

      {/* PDF CONTENT */}
      <Paper ref={invoiceRef} sx={{ p: 4, borderRadius: 3 }}>

        {/* HEADER WITH LOGO */}
        <Box display="flex" justifyContent="space-between" alignItems="center">

          <Box display="flex" alignItems="center" gap={2}>
            <Box
              component="img"
              src={Logo}
              alt="Company Logo"
              sx={{
                height: { xs: 60, sm: 70, md: 80 }, // responsive height
                width: 'auto',                      // keep original ratio
                maxWidth: '200px',                 // prevents overflow
                objectFit: 'contain',
                display: 'block'
              }}
            />

            <Box>

            </Box>
          </Box>

          <Box textAlign="right">
            <Typography fontWeight={600}>Invoice #{order.id}</Typography>
            <Typography variant="body2">
              Date: {formatDate(order.created_at)}
            </Typography>
            <Typography variant="body2">
              Payment: {formatPaymentMethod(order.payment_method)}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* BILL TO */}
        <Grid container spacing={4}>

          {/* BILL TO (LEFT) */}
          <Grid item xs={6}>
            <Typography fontWeight={600} mb={1}>
              Bill To:
            </Typography>

            <Typography fontWeight={600}>
              {address.contact_person_name}
            </Typography>

            <Typography variant="body2">
              {address.address}
            </Typography>

            <Typography variant="body2">
              {address.city}, {address.state} - {address.zip}
            </Typography>

            <Typography variant="body2">
              {address.country}
            </Typography>

            <Typography variant="body2">
              {address.phone}
            </Typography>
          </Grid>

          {/* FROM (RIGHT) */}
          <Grid item xs={6} textAlign="right">
            <Typography fontWeight={600} mb={1}>
              From:
            </Typography>

            <Typography fontWeight={700}>
              {company?.name || "Meenakshi Jewels"}
            </Typography>

            <Typography variant="body2">
              {company?.phone}
            </Typography>

            <Typography variant="body2">
              {company?.email}
            </Typography>

            <Typography variant="body2">
              {company?.address}
            </Typography>
          </Grid>

        </Grid>


        <Divider sx={{ my: 3 }} />

        {/* ITEMS TABLE HEADER */}
        <Grid container sx={{ fontWeight: 600, mb: 1 }}>
          <Grid item xs={6}>Product</Grid>
          <Grid item xs={2}>Qty</Grid>
          <Grid item xs={2}>Price</Grid>
          <Grid item xs={2} textAlign="right">Total</Grid>
        </Grid>

        {items.map((item) => (
          <Grid container key={item.id} sx={{ py: 1 }}>
            <Grid item xs={6}>{item.productName}</Grid>
            <Grid item xs={2}>{item.qty}</Grid>
            <Grid item xs={2}>₹{item.price}</Grid>
            <Grid item xs={2} textAlign="right">
              ₹{(item.qty * item.price).toLocaleString('en-IN')}
            </Grid>
          </Grid>
        ))}

        <Divider sx={{ my: 2 }} />

        {/* TOTALS */}
        <Box textAlign="right">
          <Typography>
            Subtotal: ₹{subtotal.toLocaleString('en-IN')}
          </Typography>

          {deliveryCharge > 0 && (
            <Typography>
              Delivery Charges: ₹{deliveryCharge.toLocaleString('en-IN')}
            </Typography>
          )}

          <Typography fontWeight={700} fontSize={18}>
            Grand Total: ₹{grandTotal.toLocaleString('en-IN')}
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="caption" color="text.secondary">
          Thank you for shopping with Meenakshi Jewels.
        </Typography>
      </Paper>

      {/* DOWNLOAD BUTTON */}
      <Stack direction="row" justifyContent="flex-end" mt={3}>
        <Button variant="contained" onClick={handleDownloadPDF}>
          Download PDF
        </Button>
      </Stack>

    </Container>
  );
};

export default InvoicePage;
