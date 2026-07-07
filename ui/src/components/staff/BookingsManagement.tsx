import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Container,
  Typography,
  Stack,
  Tooltip,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import CancelIcon from '@mui/icons-material/Cancel';
import InfoIcon from '@mui/icons-material/Info';
import { Booking, BookingStatus } from '../../types';
import { DateUtils } from '../../utils';

/**
 * Staff bookings management with Material-UI
 */
interface BookingsTableProps {
  bookings: Booking[];
  onViewDetails?: (booking: Booking) => void;
  onCheckIn?: (bookingId: string) => void;
  onCheckOut?: (bookingId: string) => void;
  onCancel?: (bookingId: string) => void;
}

const getStatusColor = (
  status: BookingStatus
): 'default' | 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success' => {
  switch (status) {
    case BookingStatus.CONFIRMED:
      return 'primary';
    case BookingStatus.CHECKED_IN:
      return 'success';
    case BookingStatus.CHECKED_OUT:
      return 'default';
    case BookingStatus.CANCELLED:
      return 'error';
    case BookingStatus.PENDING:
      return 'warning';
    default:
      return 'default';
  }
};

const getStatusIcon = (status: BookingStatus) => {
  switch (status) {
    case BookingStatus.CONFIRMED:
      return <CheckCircleIcon sx={{ fontSize: 18 }} />;
    case BookingStatus.CHECKED_IN:
      return <CheckCircleIcon sx={{ fontSize: 18 }} />;
    case BookingStatus.CHECKED_OUT:
      return <LogoutIcon sx={{ fontSize: 18 }} />;
    case BookingStatus.CANCELLED:
      return <CancelIcon sx={{ fontSize: 18 }} />;
    default:
      return null;
  }
};

export const BookingsManagement: React.FC<BookingsTableProps> = ({
  bookings,
  onViewDetails,
  onCheckIn,
  onCheckOut,
  onCancel,
}) => {
  if (bookings.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper
          sx={{
            p: 4,
            textAlign: 'center',
            borderRadius: 2,
            background: '#f9fafb',
          }}
        >
          <Typography variant="h6" color="textSecondary">
            No bookings found.
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            All bookings will appear here
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          mb: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <InfoIcon color="primary" />
        Manage Bookings ({bookings.length})
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          overflow: 'auto',
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '& th': {
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                },
              }}
            >
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>
                Booking ID
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>
                Customer
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>
                Check-in
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>
                Check-out
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>
                Status
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }} align="right">
                Total Price
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 700 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow
                key={booking.id}
                sx={{
                  '&:nth-of-type(odd)': {
                    backgroundColor: '#f9fafb',
                  },
                  '&:hover': {
                    backgroundColor: '#f3f4f6',
                  },
                  transition: 'background-color 0.2s ease',
                }}
              >
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                  {booking.id.slice(-8)}
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {booking.customerId}
                  </Typography>
                </TableCell>
                <TableCell>
                  {DateUtils.formatDate(booking.checkInDate)}
                </TableCell>
                <TableCell>
                  {DateUtils.formatDate(booking.checkOutDate)}
                </TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(booking.status) ?? undefined}
                    label={booking.status}
                    color={getStatusColor(booking.status)}
                    variant="outlined"
                    size="small"
                    sx={{
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: '#667eea',
                  }}
                >
                  ${Math.round(booking.totalPrice)}
                </TableCell>
                <TableCell>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 0.5,
                    }}
                  >
                    {booking.status === BookingStatus.CONFIRMED &&
                      onCheckIn && (
                        <Tooltip title="Guest Check-In">
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            onClick={() => onCheckIn(booking.id)}
                            startIcon={<CheckCircleIcon sx={{ fontSize: 16 }} />}
                            sx={{
                              textTransform: 'none',
                              fontWeight: 600,
                            }}
                          >
                            Check In
                          </Button>
                        </Tooltip>
                      )}

                    {booking.status === BookingStatus.CHECKED_IN &&
                      onCheckOut && (
                        <Tooltip title="Guest Check-Out">
                          <Button
                            size="small"
                            variant="contained"
                            color="info"
                            onClick={() => onCheckOut(booking.id)}
                            startIcon={<LogoutIcon sx={{ fontSize: 16 }} />}
                            sx={{
                              textTransform: 'none',
                              fontWeight: 600,
                            }}
                          >
                            Check Out
                          </Button>
                        </Tooltip>
                      )}

                    {(booking.status === BookingStatus.CONFIRMED ||
                      booking.status === BookingStatus.PENDING) &&
                      onCancel && (
                        <Tooltip title="Cancel Booking">
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            onClick={() => onCancel(booking.id)}
                            startIcon={<CancelIcon sx={{ fontSize: 16 }} />}
                            sx={{
                              textTransform: 'none',
                              fontWeight: 600,
                            }}
                          >
                            Cancel
                          </Button>
                        </Tooltip>
                      )}

                    {onViewDetails && (
                      <Tooltip title="View Details">
                        <Button
                          size="small"
                          variant="text"
                          color="primary"
                          onClick={() => onViewDetails(booking)}
                          startIcon={<InfoIcon sx={{ fontSize: 16 }} />}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                          }}
                        >
                          Details
                        </Button>
                      </Tooltip>
                    )}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default BookingsManagement;
