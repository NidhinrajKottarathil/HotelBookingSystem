import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import HomeIcon from '@mui/icons-material/Home';

/**
 * Header component - Top navigation with Material-UI
 */
interface HeaderProps {
  title?: string;
  userName?: string;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = 'Hotel Booking System',
  userName = 'Guest',
  onLogout,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isApiHealthy, setIsApiHealthy] = useState(false);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('https://localhost:44391/health');
        if (response.ok) {
          const data = await response.json();
          setIsApiHealthy(data.status === 'Healthy');
        } else {
          setIsApiHealthy(false);
        }
      } catch (err) {
        setIsApiHealthy(false);
      }
    };
    checkHealth();
    // Poll every 15 seconds to keep it dynamic and live
    const interval = setInterval(checkHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    onLogout?.();
  };

  return (
    <AppBar
      position="static"
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 4px 20px 0 rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingX: { xs: 2, sm: 3 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <HomeIcon sx={{ fontSize: 32, color: '#fff' }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              letterSpacing: 1,
              display: { xs: 'none', sm: 'block' },
              fontSize: { xs: '1.2rem', md: '1.5rem' },
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              display: { xs: 'block', sm: 'none' },
            }}
          >
            Hotel
          </Typography>

          {/* Health Status Dot Badge */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.8,
              ml: { xs: 1, sm: 2 },
              background: 'rgba(255,255,255,0.15)',
              padding: '4px 10px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: isApiHealthy ? '#48bb78' : '#f56565',
                boxShadow: isApiHealthy 
                  ? '0 0 8px #48bb78'
                  : '0 0 8px #f56565',
                transition: 'all 0.3s ease',
              }}
            />
            <Typography variant="caption" sx={{ color: 'white', fontWeight: 600 }}>
              {isApiHealthy ? 'API: Online' : 'API: Offline'}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            variant="body2"
            sx={{
              display: { xs: 'none', sm: 'block' },
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 500,
            }}
          >
            Welcome, {userName}
          </Typography>

          <Avatar
            onClick={handleMenuOpen}
            sx={{
              width: 40,
              height: 40,
              background: 'rgba(255,255,255,0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'rgba(255,255,255,0.5)',
              },
            }}
          >
            {userName.charAt(0).toUpperCase()}
          </Avatar>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            slotProps={{
              paper: {
                sx: {
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  mt: 1.5,
                },
              },
            }}
          >
            <MenuItem disabled>
              <Typography variant="body2">{userName}</Typography>
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
