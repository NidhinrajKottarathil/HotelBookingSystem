import React, { useState } from 'react';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  CircularProgress,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import HotelIcon from '@mui/icons-material/Hotel';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useAuth } from '../../context/AuthContext';
import { UserSession } from '../../types';
import { AuthService } from '../../services';

interface LoginProps {
  onLoginSuccess?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Registration States
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await AuthService.login({ email, password });
      
      const user: UserSession = {
        id: response.id.toString(),
        userId: response.id.toString(),
        userType: response.role.toUpperCase() as 'CUSTOMER' | 'STAFF',
        email: response.email,
        name: response.fullName,
        loginTime: new Date(),
        lastActivityTime: new Date(),
      };

      debugger;

      login(user, response.token);
      setIsLoading(false);
      onLoginSuccess?.();
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please check credentials or API connection.');
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await AuthService.register({
        email,
        password,
        fullName,
        phoneNumber,
      });

      const user: UserSession = {
        id: response.id.toString(),
        userId: response.id.toString(),
        userType: response.role.toUpperCase() as 'CUSTOMER' | 'STAFF',
        email: response.email,
        name: response.fullName,
        loginTime: new Date(),
        lastActivityTime: new Date(),
      };

      login(user, response.token);
      setIsLoading(false);
      onLoginSuccess?.();
    } catch (err: any) {
      setError(err?.message || 'Registration failed. Please check details or email uniqueness.');
      setIsLoading(false);
    }
  };

  const toggleRegisterMode = () => {
    setIsRegister(!isRegister);
    setError(null);
    setEmail('');
    setPassword('');
    setFullName('');
    setPhoneNumber('');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        px: { xs: 2, sm: 3 },
      }}
    >
      <Container maxWidth="sm">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 4, color: 'white' }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <HotelIcon sx={{ fontSize: 48 }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Hotel Booking System
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            Manage bookings and rooms efficiently
          </Typography>
        </Box>

        {/* Login/Register Card */}
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              p: 3,
              color: 'white',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {isRegister ? <PersonAddIcon /> : <LockIcon />}
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {isRegister ? 'Create Account' : 'Login'}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ p: 4 }}>
            <form onSubmit={isRegister ? handleRegister : handleLogin}>
              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              {/* Full Name & Phone inputs for Registration only */}
              {isRegister && (
                <>
                  <TextField
                    fullWidth
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={isLoading}
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    required
                  />
                  <TextField
                    fullWidth
                    label="Phone Number"
                    placeholder="Enter your phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    disabled={isLoading}
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    required
                  />
                </>
              )}

              {/* Email Input */}
              <TextField
                fullWidth
                type="email"
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                sx={{ mb: 2.5 }}
                variant="outlined"
                required
              />

              {/* Password Input */}
              <TextField
                fullWidth
                type="password"
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                sx={{ mb: 3 }}
                variant="outlined"
                required
              />

              {/* Action Button */}
              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={
                  isLoading || 
                  !email || 
                  !password || 
                  (isRegister && (!fullName || !phoneNumber))
                }
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 700,
                  background:
                    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                  },
                  '&:disabled': {
                    background: '#cbd5e0',
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : isRegister ? (
                  'Register'
                ) : (
                  'Login'
                )}
              </Button>
            </form>

            {/* Toggle Login/Register */}
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Button
                variant="text"
                onClick={toggleRegisterMode}
                disabled={isLoading}
                sx={{
                  color: '#764ba2',
                  fontWeight: 600,
                  textTransform: 'none',
                }}
              >
                {isRegister
                  ? 'Already have an account? Login'
                  : "Don't have an account? Register"}
              </Button>
            </Box>

          </Box>
        </Card>

        {/* Footer Note */}
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 3,
            color: 'rgba(255,255,255,0.8)',
          }}
        >
        </Typography>
      </Container>
    </Box>
  );
};

export default Login;
