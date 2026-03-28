// components/Auth/SignUpPage.tsx
import React, { useState } from 'react';
import {
    Box, Container, Paper, Typography, TextField, Button,
    IconButton, InputAdornment, Grid
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
    Mail, Lock, User, Eye, EyeOff, Phone,
} from 'lucide-react';
import axios from 'axios';


const SignUpPage: React.FC = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [apiMessage, setApiMessage] = useState('');
    const [apiError, setApiError] = useState('');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError('');
        setApiMessage('');

        if (!formData.phone.trim()) {
            setErrors({ phone: 'Phone number is required' });
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                'http://192.168.1.103:3012/api/auth/send-otp', // 🔴 change if needed
                {
                    mobileNo: formData.phone.startsWith('+91')
                        ? formData.phone
                        : `+91${formData.phone}`,
                }
            );

            console.log('OTP API RESPONSE 👉', response.data);

            if (response.data.success) {
                setApiMessage(response.data.message);
            }

        } catch (err: any) {
            console.error(err);
            setApiError(
                err.response?.data?.message || 'Failed to send OTP'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#f0f2f5',
            py: { xs: 4, md: 4 },
        }}>
            <Container maxWidth="lg">
                <Paper
                    elevation={5}
                    sx={{
                        borderRadius: 4,
                        overflow: 'hidden', // Ensures image stays within rounded corners
                        display: 'flex'
                    }}
                >
                    <Grid container>

                        {/* LEFT SIDE: Gemstone Image */}
                        <Grid item xs={12} md={6} sx={{
                            // Using a high-quality Sapphire gemstone image
                            backgroundImage: 'url("../assets/gemstone1.png")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            minHeight: { xs: '200px', md: '100%' }, // Shows a banner on mobile, full height on desktop
                            position: 'relative'
                        }}>
                            {/* Dark overlay to make it look premium */}
                            <Box sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                backgroundColor: 'rgba(0,0,0,0.1)'
                            }} />
                        </Grid>

                        {/* RIGHT SIDE: Form */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{
                                p: { xs: 3, md: 6 },
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                height: '100%'
                            }}>
                                <Box sx={{ textAlign: 'center', mb: 4 }}>
                                    <Typography variant="h4" color="primary" gutterBottom fontWeight={700}>
                                        Create Account
                                    </Typography>
                                    <Typography color="text.secondary">
                                        Join our exclusive gemstone community
                                    </Typography>
                                </Box>

                                {apiMessage && (
                                    <Typography color="success.main" textAlign="center" sx={{ mb: 2 }}>
                                        {apiMessage}
                                    </Typography>
                                )}

                                {apiError && (
                                    <Typography color="error" textAlign="center" sx={{ mb: 2 }}>
                                        {apiError}
                                    </Typography>
                                )}


                                <form onSubmit={handleSubmit}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth
                                                label="First Name"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                error={!!errors.firstName}
                                                helperText={errors.firstName}
                                                InputProps={{
                                                    startAdornment: (
                                                        <InputAdornment position="start">
                                                            <User size={20} color="#666" />
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth
                                                label="Last Name"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <TextField
                                                fullWidth
                                                label="Email Address"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                error={!!errors.email}
                                                helperText={errors.email}
                                                InputProps={{
                                                    startAdornment: (
                                                        <InputAdornment position="start">
                                                            <Mail size={20} color="#666" />
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <TextField
                                                fullWidth
                                                label="Phone Number"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                InputProps={{
                                                    startAdornment: (
                                                        <InputAdornment position="start">
                                                            <Phone size={20} color="#666" />
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth
                                                label="Password"
                                                name="password"
                                                type={showPassword ? 'text' : 'password'}
                                                value={formData.password}
                                                onChange={handleChange}
                                                error={!!errors.password}
                                                helperText={errors.password}
                                                InputProps={{
                                                    startAdornment: (
                                                        <InputAdornment position="start">
                                                            <Lock size={20} color="#666" />
                                                        </InputAdornment>
                                                    ),
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            <IconButton
                                                                onClick={() => setShowPassword(!showPassword)}
                                                                edge="end"
                                                            >
                                                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                fullWidth
                                                label="Confirm Password"
                                                name="confirmPassword"
                                                type={showPassword ? 'text' : 'password'}
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                error={!!errors.confirmPassword}
                                                helperText={errors.confirmPassword}
                                                InputProps={{
                                                    startAdornment: (
                                                        <InputAdornment position="start">
                                                            <Lock size={20} color="#666" />
                                                        </InputAdornment>
                                                    ),
                                                }}
                                            />
                                        </Grid>
                                    </Grid>

                                    <Button
                                        type="submit"
                                        fullWidth
                                        variant="contained"
                                        size="large"
                                        disabled={loading}
                                        sx={{ mt: 4, py: 1.5, borderRadius: 50 }}
                                    >
                                        {loading ? 'Sending OTP...' : 'Create Account'}
                                    </Button>

                                </form>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>
            </Container>
        </Box>
    );
};

export default SignUpPage;