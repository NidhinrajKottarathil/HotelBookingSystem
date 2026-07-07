import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Box,
  Chip,
  Skeleton,
  Container,
  Rating,
  Divider,
} from '@mui/material';
import BedtimeIcon from '@mui/icons-material/Bedtime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { AvailabilityResult } from '../../types';
import { DateUtils } from '../../utils';

/**
 * Room availability display with Material-UI
 */
interface RoomAvailabilityProps {
  rooms: AvailabilityResult[];
  onSelectRoom: (room: AvailabilityResult) => void;
  isLoading?: boolean;
  checkInDate?: Date;
  checkOutDate?: Date;
}

export const RoomAvailability: React.FC<RoomAvailabilityProps> = ({
  rooms,
  onSelectRoom,
  isLoading = false,
  checkInDate,
  checkOutDate,
}) => {
  const nights =
    checkInDate && checkOutDate
      ? DateUtils.calculateNights(checkInDate, checkOutDate)
      : 1;

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <Skeleton variant="rectangular" height={200} />
              <CardContent>
                <Skeleton width="80%" />
                <Skeleton width="60%" />
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    );
  }

  if (rooms.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <BedtimeIcon sx={{ fontSize: 64, color: 'gray', mb: 2, opacity: 0.5 }} />
        <Typography variant="h6" color="textSecondary" sx={{ mt: 2 }}>
          No rooms available for the selected dates.
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
          Please try different dates or room categories.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          mb: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <CheckCircleIcon color="success" />
        Available Rooms ({rooms.length})
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {rooms.map((room) => {
          const totalPrice = room.pricePerNight * nights;
          const savings = totalPrice * 0.1; // 10% loyalty discount example

          return (
            <Card
              key={room.roomId}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 2,
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
                },
              }}
            >
                {/* Header */}
                <Box
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    p: 2.5,
                    color: 'white',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'start',
                      mb: 1,
                    }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {room.category}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Room {room.roomNumber}
                      </Typography>
                    </Box>
                    <Chip
                      label="Available"
                      size="small"
                      sx={{
                        background: 'rgba(255,255,255,0.3)',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                  <Rating value={4} readOnly size="small" sx={{ mt: 1 }} />
                </Box>

                {/* Content */}
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* Price per night */}
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Per Night
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#667eea',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                      }}
                    >
                      <AttachMoneyIcon sx={{ fontSize: 20 }} />
                      {Math.round(room.pricePerNight)}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Total price */}
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Total for {nights} night{nights > 1 ? 's' : ''}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          color: '#2d3748',
                        }}
                      >
                        ${Math.round(totalPrice)}
                      </Typography>
                      {savings > 0 && (
                        <Chip
                          label={`Save $${Math.round(savings)}`}
                          size="small"
                          color="success"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  </Box>

                  {/* Amenities preview */}
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="caption" color="textSecondary">
                      Features
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                      <Chip
                        label="WiFi"
                        variant="outlined"
                        size="small"
                        sx={{ height: 24 }}
                      />
                      <Chip
                        label="AC"
                        variant="outlined"
                        size="small"
                        sx={{ height: 24 }}
                      />
                      <Chip
                        label="TV"
                        variant="outlined"
                        size="small"
                        sx={{ height: 24 }}
                      />
                    </Box>
                  </Box>
                </CardContent>

                {/* Actions */}
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={() => onSelectRoom(room)}
                    sx={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      fontWeight: 700,
                      textTransform: 'none',
                      fontSize: '1rem',
                      py: 1.2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.02)',
                        boxShadow: '0 8px 24px rgba(245, 87, 108, 0.4)',
                      },
                    }}
                  >
                    Book Now
                  </Button>
                </CardActions>
              </Card>
          );
        })}
      </Box>
    </Container>
  );
};

export default RoomAvailability;
