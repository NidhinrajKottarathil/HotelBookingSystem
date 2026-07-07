import { useState, useEffect } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box, Tabs, Tab, Fade } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import EventNoteIcon from '@mui/icons-material/EventNote';
import './App.css';
import { Header, Footer, Alert } from './components/common';
import { Login } from './components/auth';
import { RoomSearch, RoomAvailability } from './components/customer';
import { RoomDashboard, BookingsManagement } from './components/staff';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { RoomProvider } from './context/RoomContext';
import {
  RoomService,
  BookingService,
} from './services';
import { SearchCriteria, AvailabilityResult, Room } from './types';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8b9cf6',
      dark: '#5a67d8',
    },
    secondary: {
      main: '#f5576c',
      light: '#f78fb3',
      dark: '#d63447',
    },
    success: {
      main: '#48bb78',
    },
    warning: {
      main: '#ed8936',
    },
    error: {
      main: '#f56565',
    },
    info: {
      main: '#4299e1',
    },
    background: {
      default: '#f7fafc',
      paper: '#fff',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '8px',
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
  },
});

/**
 * Main App Component
 */
function AppContent() {
  const { user, logout, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'bookings'>('dashboard');
  const [availableRooms, setAvailableRooms] = useState<AvailabilityResult[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRooms = async () => {
    setIsLoading(true);
    try {
      const allRooms = await RoomService.getAllRooms();
      setRooms(allRooms);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch rooms');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {debugger;
    if (isAuthenticated && user?.userType === 'STAFF') {
      fetchRooms();
    }
  }, [isAuthenticated, user]);

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Login />
      </ThemeProvider>
    );
  }

  const handleRoomSearch = async (criteria: SearchCriteria) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await RoomService.searchAvailableRooms(criteria);
      setAvailableRooms(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectRoom = (room: AvailabilityResult) => {
    alert(`Room selected: ${room.roomNumber} - ${room.category}`);
  };

  const handleRefreshDashboard = () => {
    fetchRooms();
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#f7fafc',
      }}
    >
      <Header
        title="Hotel Booking System"
        userName={user?.name}
        onLogout={handleLogout}
      />

      <Box
        component="main"
        sx={{
          flex: 1,
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 1, sm: 2, md: 0 },
        }}
      >
        {error && (
          <Box sx={{ maxWidth: 'lg', mx: 'auto', px: { xs: 1, sm: 2 } }}>
            <Alert
              type="error"
              message={error}
              onClose={() => setError(null)}
            />
          </Box>
        )}

        {/* Customer Portal */}
        {user?.userType === 'CUSTOMER' ? (
          <Box sx={{ space: 3 }}>
            <RoomSearch onSearch={handleRoomSearch} isLoading={isLoading} />
            <RoomAvailability
              rooms={availableRooms}
              onSelectRoom={handleSelectRoom}
              isLoading={isLoading}
              checkInDate={new Date()}
              checkOutDate={new Date(Date.now() + 86400000)}
            />
          </Box>
        ) : (
          // Staff Portal
          <Box sx={{ maxWidth: 'lg', mx: 'auto', px: { xs: 1, sm: 2 }, width: '100%' }}>
            {/* Navigation Tabs */}
            <Box
              sx={{
                background: 'white',
                borderRadius: 2,
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                mb: 4,
                overflow: 'hidden',
              }}
            >
              <Tabs
                value={currentPage === 'dashboard' ? 0 : 1}
                onChange={(_, newValue) => {
                  setCurrentPage(newValue === 0 ? 'dashboard' : 'bookings');
                }}
                sx={{
                  '& .MuiTabs-indicator': {
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    height: 3,
                  },
                }}
              >
                <Tab
                  icon={<DashboardIcon />}
                  iconPosition="start"
                  label="Dashboard"
                  sx={{
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: currentPage === 'dashboard' ? '#667eea' : '#718096',
                    '&:hover': {
                      color: '#667eea',
                      backgroundColor: 'rgba(102, 126, 234, 0.04)',
                    },
                  }}
                />
                <Tab
                  icon={<EventNoteIcon />}
                  iconPosition="start"
                  label="Bookings"
                  sx={{
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: currentPage === 'bookings' ? '#667eea' : '#718096',
                    '&:hover': {
                      color: '#667eea',
                      backgroundColor: 'rgba(102, 126, 234, 0.04)',
                    },
                  }}
                />
              </Tabs>
            </Box>

            {currentPage === 'dashboard' && (
              <Fade in={true} timeout={300}>
                <Box>
                  <RoomDashboard
                    statistics={{
                      total: rooms.length,
                      available: rooms.filter(
                        (r) => r.status === 'AVAILABLE'
                      ).length,
                      occupied: rooms.filter(
                        (r) => r.status === 'OCCUPIED'
                      ).length,
                      maintenance: rooms.filter(
                        (r) => r.status === 'MAINTENANCE'
                      ).length,
                      occupancyRate: rooms.length > 0
                        ? Math.round((rooms.filter(r => r.status === 'OCCUPIED').length / rooms.length) * 100).toString()
                        : '0',
                    }}
                    onRefresh={handleRefreshDashboard}
                  />
                </Box>
              </Fade>
            )}

            {currentPage === 'bookings' && (
              <Fade in={true} timeout={300}>
                <Box>
                  <BookingsManagement
                    bookings={BookingService.getActiveBookings()}
                    onViewDetails={(booking) =>
                      alert(
                        `Booking details: ${JSON.stringify(booking, null, 2)}`
                      )
                    }
                  />
                </Box>
              </Fade>
            )}
          </Box>
        )}
      </Box>
      <Footer />
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BookingProvider>
          <RoomProvider>
            <AppContent />
          </RoomProvider>
        </BookingProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
