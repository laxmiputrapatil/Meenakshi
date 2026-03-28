import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Avatar,
  Chip,
  Box,
  Grid,
  List,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  Divider,
  Breadcrumbs,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  useTheme,
  alpha,
  Paper,
  InputAdornment
} from '@mui/material';
import {
  Phone,
  Email,
  Logout,
  PersonOutline,
  VerifiedUser,
  Home as HomeIcon,
  Edit,
  FavoriteBorder,
  ShoppingBagOutlined,
  ChevronRight
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { BASE_URL } from '@/api';
import { toast } from 'react-toastify';
import DiamondLoader from './DiamondLoader';

/* ================= INTERFACE ================= */

interface UserProfile {
  id: number;
  name: string;
  phone: string;
  email: string;
  is_active: number;
}

/* ================= COMPONENT ================= */

const MyProfile: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [openEdit, setOpenEdit] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editForm, setEditForm] = useState({
    f_name: '',
    l_name: '',
    phone: '',
    email: ''
  });

  /* ================= FETCH PROFILE ================= */

  useEffect(() => {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const formData = new FormData();
        formData.append('programType', 'getUserProfileDetails');
        formData.append('authToken', authToken);

        const res = await fetch(`${BASE_URL}/users/user`, {
          method: 'POST',
          headers: {
            Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
          },
          body: formData,
        });

        const result = await res.json();

        if (result?.success && Array.isArray(result.data) && result.data.length > 0) {
          setUser(result.data[0]);
        } else {
          toast.error('Failed to load profile');
          navigate('/login');
        }
      } catch (err) {
        console.error(err);
        toast.error('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('isLoggedIn');
    toast.success('Logged out successfully');
    navigate('/');
  };

  /* ================= UPDATE PROFILE ================= */

  const handleUpdateProfile = async () => {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      navigate('/login');
      return;
    }

    // Validate phone number
    if (editForm.phone && editForm.phone.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('programType', 'updateProfile');
      formData.append('authToken', authToken);
      formData.append('f_name', editForm.f_name);
      formData.append('l_name', editForm.l_name);
      // Add +91 prefix to phone number before sending
      formData.append('phone', editForm.phone ? `+91${editForm.phone}` : '');
      formData.append('email', editForm.email);

      const res = await fetch(`${BASE_URL}/users/user`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
        },
        body: formData,
      });

      const result = await res.json();

      if (!result?.success) {
        toast.error(result?.message || 'Update failed');
        return;
      }

      setUser(prev =>
        prev
          ? {
              ...prev,
              name: `${editForm.f_name} ${editForm.l_name}`.trim(),
              phone: `+91${editForm.phone}`,
              email: editForm.email,
            }
          : prev
      );

      toast.success('Profile updated successfully 🎉');
      setOpenEdit(false);
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong while updating profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <DiamondLoader belowHeader label="My Account" text="Loading your profile…" />;
  }

  if (!user) return null;

  /* ================= MENU CONFIG ================= */

  const menuItems = [
    { text: 'My Profile', icon: <PersonOutline />, path: '/profile' },
    { text: 'My Orders', icon: <ShoppingBagOutlined />, path: '/orders' },
    { text: 'Wishlist', icon: <FavoriteBorder />, path: '/wishlist' },
  ];

  /* ================= UI HELPER COMPONENTS ================= */

  const DetailItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | null | undefined }) => {
    const isNA = !value || value.trim() === "";
    const displayValue = isNA ? "N/A" : value;

    return (
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          height: '100%',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: alpha(theme.palette.primary.main, 0.01),
            boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.08)}`,
          }
        }}
      >
        <Box sx={{
          p: 1.5,
          borderRadius: 2.5,
          bgcolor: alpha(theme.palette.primary.main, 0.1),
          color: 'primary.main',
          display: 'flex'
        }}>
          {icon}
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700, fontSize: '0.65rem' }}>
            {label}
          </Typography>
          <Typography variant="body1" fontWeight={600} sx={{ color: isNA ? 'text.disabled' : 'text.primary' }}>
            {displayValue}
          </Typography>
        </Box>
      </Paper>
    );
  };

  // Function to get phone number without +91 prefix for editing
  const getPhoneWithoutPrefix = (phone: string) => {
    if (!phone) return '';
    if (phone.startsWith('+91')) {
      return phone.substring(3);
    }
    return phone;
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 4 }}>
        <Link
          underline="hover"
          color="inherit"
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: '0.85rem' }}
          onClick={() => navigate('/')}
        >
          <HomeIcon fontSize="inherit" sx={{ mr: 0.5 }} />
          Home
        </Link>
        <Typography color="text.primary" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>My Account</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* SIDEBAR */}
        <Grid item xs={12} md={4} lg={3}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 5,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0px 10px 30px rgba(0,0,0,0.04)'
            }}
          >
            <Box sx={{
              height: 80,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            }} />

            <Box sx={{ textAlign: 'center', px: 2, pb: 3, mt: -5 }}>
              <Avatar
                sx={{
                  width: 90,
                  height: 90,
                  margin: '0 auto',
                  border: '4px solid white',
                  bgcolor: 'primary.main',
                  fontSize: '2rem',
                  fontWeight: 700,
                  boxShadow: '0 4px 14px rgba(0,0,0,0.1)'
                }}
              >
                {(user.name || "U").charAt(0)}
              </Avatar>

              <Typography variant="h6" fontWeight={800} sx={{ mt: 2 }}>
                {user.name || "N/A"}
              </Typography>
              
              <Chip
                icon={user.is_active ? <VerifiedUser sx={{ fontSize: '14px !important' }} /> : undefined}
                label={user.is_active ? 'Verified Account' : 'Inactive'}
                color={user.is_active ? 'success' : 'default'}
                size="small"
                sx={{ mt: 1, fontWeight: 700, height: 24, fontSize: '0.7rem' }}
              />
            </Box>

            <Divider />

            <List sx={{ p: 1.5 }}>
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <ListItemButton
                    key={item.text}
                    selected={isActive}
                    onClick={() => navigate(item.path)}
                    sx={{
                      mb: 0.5,
                      borderRadius: 3,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      '&.Mui-selected': { bgcolor: alpha(theme.palette.primary.main, 0.08) },
                      '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.04) }
                    }}
                  >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 700 : 500, fontSize: '0.9rem' }} />
                    {isActive && <ChevronRight fontSize="small" />}
                  </ListItemButton>
                );
              })}
              <Divider sx={{ my: 1.5 }} />
              <ListItemButton
                onClick={handleLogout}
                sx={{ borderRadius: 3, color: 'error.main', '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.05) } }}
              >
                <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}><Logout /></ListItemIcon>
                <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }} />
              </ListItemButton>
            </List>
          </Paper>
        </Grid>

        {/* MAIN CONTENT */}
        <Grid item xs={12} md={8} lg={9}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 5,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0px 10px 30px rgba(0,0,0,0.04)'
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 5 }}>
              <Box>
                <Typography variant="h4" fontWeight={800} gutterBottom>Personal Information</Typography>
                <Typography variant="body1" color="text.secondary">
                    Update your account details and contact information
                </Typography>
              </Box>
              <Button
                variant="contained"
                disableElevation
                startIcon={<Edit />}
                onClick={() => {
                  const parts = (user.name || '').split(' ');
                  setEditForm({
                    f_name: parts[0] || '',
                    l_name: parts.slice(1).join(' ') || '',
                    phone: getPhoneWithoutPrefix(user.phone || ''),
                    email: user.email || ''
                  });
                  setOpenEdit(true);
                }}
                sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 700, px: 3 }}
              >
                Edit Profile
              </Button>
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <DetailItem icon={<PersonOutline />} label="Full Name" value={user.name} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <DetailItem icon={<Email />} label="Email Address" value={user.email} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <DetailItem icon={<Phone />} label="Phone Number" value={user.phone} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <DetailItem icon={<VerifiedUser />} label="Account Status" value={user.is_active ? "Active" : "Inactive"} />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* EDIT DIALOG */}
      <Dialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: 5, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, fontSize: '1.5rem' }}>Update Profile</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Changes will be reflected across your account immediately.
          </Typography>
          <Stack spacing={3}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="First Name"
                fullWidth
                value={editForm.f_name}
                onChange={e => setEditForm({ ...editForm, f_name: e.target.value })}
              />
              <TextField
                label="Last Name"
                fullWidth
                value={editForm.l_name}
                onChange={e => setEditForm({ ...editForm, l_name: e.target.value })}
              />
            </Stack>
            <TextField
              label="Phone Number"
              fullWidth
              value={editForm.phone}
              onChange={(e) => {
                let phoneValue = e.target.value;
                // Remove any existing +91 prefix if user types it
                if (phoneValue.startsWith('+91')) {
                  phoneValue = phoneValue.substring(3);
                }
                // Only allow numbers
                phoneValue = phoneValue.replace(/[^0-9]/g, '');
                // Limit to 10 digits
                if (phoneValue.length <= 10) {
                  setEditForm({ ...editForm, phone: phoneValue });
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      +91
                    </Typography>
                  </InputAdornment>
                )
              }}
              placeholder="9876543210"
              helperText="Enter 10-digit mobile number"
            />
            <TextField
              label="Email Address"
              fullWidth
              value={editForm.email}
              onChange={e => setEditForm({ ...editForm, email: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenEdit(false)} color="inherit" sx={{ fontWeight: 700 }}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleUpdateProfile}
            disabled={saving}
            sx={{ fontWeight: 700, px: 4, borderRadius: 3 }}
          >
            {saving ? 'Updating...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MyProfile;