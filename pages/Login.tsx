import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Stack,
  Paper
} from '@mui/material';
import { toast } from 'react-toastify';
import { sendOtpApi, verifyOtpApi } from '../api';
import { useNavigate } from 'react-router-dom';
import logo from "../assets/mlogo.png"

const Login: React.FC = () => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [userId, setUserId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();
  const [receivedOtp, setReceivedOtp] = useState<string>('');

  /* ================= SEND OTP ================= */
  const handleSendOtp = async () => {
    if (phone.length !== 10) {
      toast.error('Enter valid 10-digit mobile number');
      return;
    }

    try {
      setLoading(true);

      const result = await sendOtpApi(phone);
      console.log('SEND OTP RESPONSE:', result);

      if (result?.data?.success) {
        setUserId(String(result.data.data.id));

        if (result?.data?.data?.otp) {
          setReceivedOtp(String(result.data.data.otp));
        }

        toast.success('OTP sent successfully');
        setStep('otp');
      } else {
        toast.error(result?.data?.message || 'Failed to send OTP');
      }
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong while sending OTP');
    } finally {
      setLoading(false);
    }
  };

  /* ================= VERIFY OTP ================= */
  const handleVerifyOtp = async () => {
    if (!otp) {
      toast.error('Enter OTP');
      return;
    }

    try {
      setLoading(true);

      const response = await verifyOtpApi(userId, otp);
      const data = response?.data;

      console.log('VERIFY OTP RESPONSE:', data);

      if (!data?.success) {
        toast.error(data?.message || 'Invalid OTP');
        return;
      }

      toast.success('Login successful 🎉');

      const authToken = data?.data?.authToken;
      if (authToken) {
        localStorage.setItem('authToken', authToken);
      }

      localStorage.setItem('isLoggedIn', 'true');

      setTimeout(() => {
        window.location.href = '/';
      }, 800);
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong while verifying OTP');
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */
  return (
    <Container maxWidth="sm">
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <Paper sx={{ p: { xs: 3, sm: 4 }, width: '100%', boxShadow: 'none' }}>
          {/* LOGO - FIXED VERSION */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <img
              src={logo}
              alt="Brand Logo"
              style={{
                width: 'auto',
                maxWidth: '180px',
                height: 'auto',
                maxHeight: '120px',
                objectFit: 'contain'
              }}
            />
          </Box>

          <Typography variant="h4" fontWeight={700} textAlign="center" mb={3}>
            Login
          </Typography>

          {/* ================= PHONE STEP ================= */}
          {step === 'phone' && (
            <Stack spacing={3}>
              <TextField
                label="Mobile Number"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  if (value.length <= 10) {
                    setPhone(value);
                  }
                }}
                fullWidth
                inputProps={{
                  maxLength: 10,
                  inputMode: 'numeric',
                  pattern: '[0-9]*'
                }}
                InputProps={{
                  startAdornment: (
                    <Typography color="text.secondary" mr={1}>
                      +91
                    </Typography>
                  )
                }}
              />

              <Button
                variant="contained"
                size="large"
                onClick={handleSendOtp}
                disabled={loading}
                sx={{ py: 1.5, fontWeight: 'bold' }}
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </Button>

              <Button
                size="large"
                onClick={() => Navigate('/')}
                sx={{
                  py: 1.2,
                  fontWeight: 600,
                  textTransform: 'none'
                }}
              >
                ← Back to Home
              </Button>
            </Stack>
          )}

          {/* ================= OTP STEP ================= */}
          {step === 'otp' && (
            <Stack spacing={3}>
              <Typography color="text.secondary" textAlign="center">
                OTP sent to +91 <strong>{phone}</strong>
              </Typography>

              {receivedOtp && (
                <Box
                  bgcolor="success.light"
                  p={1}
                  borderRadius={1}
                  textAlign="center"
                >
                  <Typography
                    color="success.contrastText"
                    fontWeight={600}
                  >
                    Your OTP: {receivedOtp}
                  </Typography>
                </Box>
              )}

              <TextField
                label="Enter OTP"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                fullWidth
                autoFocus
              />

              <Button
                variant="contained"
                size="large"
                onClick={handleVerifyOtp}
                disabled={loading}
                sx={{ py: 1.5, fontWeight: 'bold' }}
              >
                {loading ? 'Verifying...' : 'Verify & Login'}
              </Button>

              <Button
                onClick={() => {
                  setStep('phone');
                  setOtp('');
                  setReceivedOtp('');
                }}
                color="inherit"
                sx={{ textTransform: 'none' }}
              >
                Change number
              </Button>
            </Stack>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;