import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Gift } from 'lucide-react';
import { Drawer, Box, Typography, IconButton, Button, Stack, Avatar, LinearProgress, Divider } from '@mui/material';
import { CartItem } from '../types';
import { Link as RouterLink } from 'react-router-dom';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  removeFromCart: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const FREE_GIFT_THRESHOLD = 20000;
  const progress = Math.min((total / FREE_GIFT_THRESHOLD) * 100, 100);

  return (
    <Drawer anchor="right" open={isOpen} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 } } }}>
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        
        {/* Header */}
        <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack direction="row" alignItems="center" spacing={1}>
             <ShoppingBag size={20} />
             <Typography variant="h6" fontWeight="bold" fontFamily="'Playfair Display', serif">Shopping Bag ({cartItems.length})</Typography>
          </Stack>
          <IconButton onClick={onClose} size="small" sx={{ bgcolor: 'grey.100', '&:hover': { bgcolor: 'grey.200' } }}>
            <X size={20} />
          </IconButton>
        </Box>

        {/* Free Gift Progress */}
        {cartItems.length > 0 && (
            <Box sx={{ px: 3, py: 2, bgcolor: 'primary.light' }}>
                <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <Gift size={16} color="#103178" />
                    <Typography variant="caption" fontWeight="bold" color="primary.main">
                        {progress < 100 
                            ? `Spend ₹${(FREE_GIFT_THRESHOLD - total).toLocaleString()} more for a FREE Gold Coin!` 
                            : "Congratulations! You've unlocked a FREE Gold Coin!"}
                    </Typography>
                </Stack>
                <LinearProgress variant="determinate" value={progress} sx={{ height: 6, borderRadius: 3, bgcolor: 'white', '& .MuiLinearProgress-bar': { bgcolor: 'secondary.main' } }} />
            </Box>
        )}

        {/* Cart Items */}
        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3, bgcolor: 'white' }}>
          {cartItems.length === 0 ? (
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.6 }}>
              <ShoppingBag size={48} strokeWidth={1} />
              <Typography variant="subtitle1" sx={{ mt: 2 }}>Your bag is empty.</Typography>
              <Button onClick={onClose} variant="text" sx={{ mt: 1 }}>Continue Shopping</Button>
            </Box>
          ) : (
            <Stack spacing={3}>
              {cartItems.map((item) => (
                <Box key={item.id} sx={{ display: 'flex', gap: 2 }}>
                  <Avatar src={item.image} variant="rounded" sx={{ width: 80, height: 80, border: 1, borderColor: 'divider' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                      <Typography variant="subtitle2" fontWeight="bold" noWrap sx={{ maxWidth: 160, fontFamily: "'Playfair Display', serif" }}>{item.name}</Typography>
                      <IconButton size="small" onClick={() => removeFromCart(item.id)} sx={{ p: 0.5, color: 'error.main' }}>
                        <Trash2 size={16} />
                      </IconButton>
                    </Box>
                    <Typography variant="caption" color="text.secondary" display="block" mb={1}>{item.purity} {item.metal}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ border: 1, borderColor: 'divider', px: 1, py: 0.5, borderRadius: 1, bgcolor: 'grey.50' }}>Qty: {item.quantity}</Typography>
                      <Typography variant="subtitle2" fontWeight="bold" color="primary.main">₹{item.price.toLocaleString()}</Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Box>

        {/* Footer */}
        {cartItems.length > 0 && (
          <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider', bgcolor: 'grey.50' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Subtotal</Typography>
              <Typography variant="subtitle1" fontWeight="bold">₹{total.toLocaleString()}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="body2" color="text.secondary">Shipping</Typography>
              <Typography variant="body2" color="success.main" fontWeight="bold">Free</Typography>
            </Box>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">Total</Typography>
              <Typography variant="h6" fontWeight="bold" color="primary.main">₹{total.toLocaleString()}</Typography>
            </Box>
            <Button component={RouterLink} to="/checkout" variant="contained" fullWidth size="large" sx={{ py: 1.5 }} endIcon={<ArrowRight size={18} />} onClick={onClose}>
              Checkout
            </Button>
            <Typography variant="caption" color="text.secondary" display="block" align="center" mt={2}>
              Secure Checkout • 15-Day Returns
            </Typography>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default CartDrawer;