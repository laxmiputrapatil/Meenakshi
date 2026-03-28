import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Stack,
  Button,
  Avatar,
  Chip,
  Box,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Card,
  CardContent,
  Breadcrumbs,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import {
  Phone,
  Email,
  AccountBalanceWallet,
  Logout,
  Stars,
  PersonOutline,
  VerifiedUser,
  Home as HomeIcon,
  Edit
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '@/api';

// --- INTERFACES ---
interface UserProfile {
  id: number;
  name: string;
  phone: string;
  email: string;
  is_active: number;
  wallet_balance: number | null;
  loyalty_point: string;
}

const MyProfile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [openEdit, setOpenEdit] = useState(false);

  const [editForm, setEditForm] = useState({
    f_name: '',
    l_name: '',
    phone: '',
    email: ''
  });

  /* ================= FETCH PROFILE (LOGIC UNCHANGED) ================= */
  useEffect(() => {
    const token = localStorage.getItem('authToken') || 'Guest'

    if (!token) {
      navigate('/login');
      return;
    }

    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/auth/profile`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });

        if (!res.ok) {
          throw new Error('Unauthorized');
        }

        const result = await res.json();
        console.log('PROFILE RESPONSE:', result);

        if (isMounted && result?.success && result?.data?.user) {
          setUser(result.data.user);
        }
      } catch (err) {
        console.error('Profile fetch error:', err);
        if (isMounted) navigate('/login');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  if (loading) return null;
  if (!user) return null;

  const handleUpdateProfile = async () => {
    const token = localStorage.getItem('authToken') || 'Guest'

    try {
      const res = await fetch(`${BASE_URL}/api/user/`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
         
        },
        body: JSON.stringify({
          programType: 'updateProfile',
          f_name: editForm.f_name,
          l_name: editForm.l_name,
          phone: editForm.phone,
          email: editForm.email
        })

      });

      const result = await res.json();
      console.log("Update", result);

      if (!result.success) {
        alert(result.message || 'Failed to update profile');
        return;
      }

      // ✅ Update UI instantly
      setUser(prev =>
        prev
          ? {
            ...prev,
            name: `${editForm.f_name} ${editForm.l_name}`,
            phone: editForm.phone,
            email: editForm.email
          }
          : prev
      );


      setOpenEdit(false);
    } catch (err) {
      console.error('Update profile error:', err);
      alert('Something went wrong');
    }
  };


  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
        <Link
          underline="hover"
          color="inherit"
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
          Home
        </Link>

        <Typography color="text.primary" fontWeight={500}>
          My Account
        </Typography>
      </Breadcrumbs>

      {/* Page Title */}

      <Typography variant="h5" fontWeight="600" sx={{ mb: 3 }}>
        Account Settings
      </Typography>

      <Grid container spacing={3}>
        {/* LEFT COLUMN: IDENTITY CARD */}
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ textAlign: 'center', p: 2 }}>
            <CardContent>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: 'primary.main',
                  fontSize: 40,
                  mx: 'auto',
                  mb: 2
                }}
              >
                {user.name?.charAt(0).toUpperCase()}
              </Avatar>
              <Typography variant="h6" fontWeight="bold">
                {user.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Member since 2024
              </Typography>

              <Chip
                icon={<VerifiedUser sx={{ fontSize: '16px !important' }} />}
                label={user.is_active ? 'Active Account' : 'Inactive'}
                color={user.is_active ? 'success' : 'default'}
                variant="outlined"
                size="small"
                sx={{ mt: 1 }}
              />
            </CardContent>

            <Divider />

            <Box sx={{ p: 2 }}>
              <Button
                variant="outlined"
                color="error"
                fullWidth
                startIcon={<Logout />}
                onClick={handleLogout}
              >
                Sign Out
              </Button>
            </Box>
          </Card>
        </Grid>

        {/* RIGHT COLUMN: DETAILS & STATS */}
        <Grid item xs={12} md={8}>
          {/* 2. Personal Information List */}
          <Card variant="outlined">
            <Box
              sx={{
                px: 3,
                py: 2,
                bgcolor: 'grey.50',
                borderBottom: 1,
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Typography variant="subtitle1" fontWeight="600">
                Personal Information
              </Typography>

              <Button
                size="small"
                startIcon={<Edit />}
                onClick={() => {
                  const nameParts = user.name.split(' ');

                  setEditForm({
                    f_name: nameParts[0] || '',
                    l_name: nameParts.slice(1).join(' ') || '',
                    phone: user.phone,
                    email: user.email
                  });

                  setOpenEdit(true);
                }}

              >
                Edit
              </Button>

            </Box>

            <List sx={{ py: 0 }}>
              <ListItem sx={{ py: 2 }}>
                <ListItemIcon>
                  <PersonOutline />
                </ListItemIcon>
                <ListItemText
                  primary="Full Name"
                  secondary={user.name}
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                  secondaryTypographyProps={{ variant: 'body1', color: 'text.primary', fontWeight: 500 }}
                />
              </ListItem>
              <Divider component="li" />

              <ListItem sx={{ py: 2 }}>
                <ListItemIcon>
                  <Phone />
                </ListItemIcon>
                <ListItemText
                  primary="Phone Number"
                  secondary={user.phone}
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                  secondaryTypographyProps={{ variant: 'body1', color: 'text.primary', fontWeight: 500 }}
                />
              </ListItem>
              <Divider component="li" />

              <ListItem sx={{ py: 2 }}>
                <ListItemIcon>
                  <Email />
                </ListItemIcon>
                <ListItemText
                  primary="Email Address"
                  secondary={user.email || 'Not provided'}
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                  secondaryTypographyProps={{ variant: 'body1', color: 'text.primary', fontWeight: 500 }}
                />
              </ListItem>
              <Divider component="li" />

              <ListItem sx={{ py: 2 }}>
                <ListItemIcon>
                  <Box sx={{ width: 24, textAlign: 'center', fontWeight: 'bold', color: 'text.secondary' }}>#</Box>
                </ListItemIcon>
                <ListItemText
                  primary="User ID"
                  secondary={user.id}
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                  secondaryTypographyProps={{ variant: 'body1', color: 'text.primary', fontWeight: 500 }}
                />
              </ListItem>
            </List>
          </Card>
        </Grid>
      </Grid>
      <Dialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Profile</DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField
              label="First Name"
              fullWidth
              value={editForm.f_name}
              onChange={(e) =>
                setEditForm({ ...editForm, f_name: e.target.value })
              }
            />

            <TextField
              label="Last Name"
              fullWidth
              value={editForm.l_name}
              onChange={(e) =>
                setEditForm({ ...editForm, l_name: e.target.value })
              }
            />

            <TextField
              label="Phone Number"
              fullWidth
              value={editForm.phone}
              onChange={(e) =>
                setEditForm({ ...editForm, phone: e.target.value })
              }
            />

            <TextField
              label="Email"
              fullWidth
              value={editForm.email}
              onChange={(e) =>
                setEditForm({ ...editForm, email: e.target.value })
              }
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleUpdateProfile}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Container>

  );
};

export default MyProfile;