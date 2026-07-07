import React from 'react';
import {
  Box,
  Container,
  Typography,
  Divider,
  Stack,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

/**
 * Footer component with Material-UI
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Support',
      items: ['Help Center', 'Contact Us', 'FAQs'],
    },
    {
      title: 'Legal',
      items: ['Privacy Policy', 'Terms of Service', 'Cancellation Policy'],
    },
    {
      title: 'Follow Us',
      items: ['Facebook', 'Twitter', 'Instagram'],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        color: 'white',
        mt: 8,
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 4,
            mb: 4,
          }}
        >
          {/* Contact Info */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Contact
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2">info@hotelbooking.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2">+1-800-HOTELS</Typography>
              </Box>
            </Stack>
          </Box>

          {/* Links Sections */}
          {footerLinks.map((section) => (
            <Box key={section.title}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                {section.title}
              </Typography>
              <Stack spacing={1}>
                {section.items.map((item) => (
                  <Typography
                    key={item}
                    component="a"
                    href="#"
                    sx={{
                      color: 'rgba(255,255,255,0.8)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease',
                      display: 'block',
                      '&:hover': {
                        color: '#fff',
                        paddingLeft: '4px',
                      },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>

        <Divider sx={{ my: 3, background: 'rgba(255,255,255,0.2)' }} />

        {/* Copyright */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="body2"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              color: 'rgba(255,255,255,0.8)',
            }}
          >
            Made with
            <FavoriteBorderIcon sx={{ fontSize: 16, color: '#ff6b6b' }} />
            by Hotel Booking Team © {currentYear}. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
