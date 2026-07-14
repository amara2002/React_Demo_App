import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment
} from '@mui/material';
import { Phone } from '@mui/icons-material';
import { useAuth } from '../Context/AuthContext';
import { validatePhoneNumber } from '../Utils/validation';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const validation = validatePhoneNumber(phone);
    
    if (!validation.isValid) {
      setError(validation.message);
      return;
    }

    setLoading(true);
    
    // Mock login logic
    setTimeout(() => {
      // Accept +254712345678 as valid, but also accept any +254 valid number
      // For demo purposes, we accept any valid +254 number
      if (validation.isValid) {
        login(phone);
        navigate('/main');
      } else {
        setError('Invalid phone number');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Typography component="h1" variant="h5" sx={{ mb: 3 }}>
            Welcome to React Demo App
          </Typography>
          
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Please enter your phone number to continue
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="phone"
              label="Phone Number"
              name="phone"
              autoComplete="tel"
              autoFocus
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              error={!!error}
              helperText={error}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone />
                  </InputAdornment>
                ),
              }}
              placeholder="+254712345678"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>

            <Typography variant="caption" color="textSecondary" align="center" display="block">
              Demo: Use +254712345678 or any valid +254 number
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default LoginPage;