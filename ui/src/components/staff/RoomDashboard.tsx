import React from 'react';
import {
  Card,
  CardContent,
  Grid,
  Typography,
  Box,
  Button,
  Container,
  Paper,
  LinearProgress,
} from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import GroupIcon from '@mui/icons-material/Group';
import BuildIcon from '@mui/icons-material/Build';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RefreshIcon from '@mui/icons-material/Refresh';

/**
 * Staff room status dashboard with Material-UI
 */
interface RoomStatisticsData {
  total: number;
  available: number;
  occupied: number;
  maintenance: number;
  occupancyRate: string;
}

interface RoomDashboardProps {
  statistics?: RoomStatisticsData;
  onRefresh?: () => void;
}

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  percentage?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  percentage,
}) => (
  <Card
    sx={{
      borderRadius: 2,
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
      },
    }}
  >
    <CardContent sx={{ pb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="body2" sx={{ color: 'textSecondary', fontWeight: 600 }}>
          {title}
        </Typography>
        <Box
          sx={{
            p: 1,
            background: `${color}20`,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: color,
          }}
        >
          {icon}
        </Box>
      </Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: color,
          mb: 1,
        }}
      >
        {value}
      </Typography>

      {percentage !== undefined && (
        <Box>
          <LinearProgress
            variant="determinate"
            value={percentage}
            sx={{
              height: 6,
              borderRadius: 3,
              background: `${color}20`,
              '& .MuiLinearProgress-bar': {
                background: color,
              },
            }}
          />
        </Box>
      )}
    </CardContent>
  </Card>
);

export const RoomDashboard: React.FC<RoomDashboardProps> = ({
  statistics,
  onRefresh,
}) => {
  const defaultStats: RoomStatisticsData = {
    total: 0,
    available: 0,
    occupied: 0,
    maintenance: 0,
    occupancyRate: '0',
  };

  const stats = statistics || defaultStats;
  const occupancyPercentage =
    stats.total > 0 ? Math.round((stats.occupied / stats.total) * 100) : 0;

  const statCards = [
    {
      title: 'Total Rooms',
      value: stats.total,
      icon: <HotelIcon sx={{ fontSize: 28 }} />,
      color: '#667eea',
    },
    {
      title: 'Available',
      value: stats.available,
      icon: <CheckCircleIcon sx={{ fontSize: 28 }} />,
      color: '#48bb78',
      percentage: stats.total > 0 ? (stats.available / stats.total) * 100 : 0,
    },
    {
      title: 'Occupied',
      value: stats.occupied,
      icon: <GroupIcon sx={{ fontSize: 28 }} />,
      color: '#4299e1',
      percentage: occupancyPercentage,
    },
    {
      title: 'Maintenance',
      value: stats.maintenance,
      icon: <BuildIcon sx={{ fontSize: 28 }} />,
      color: '#ed8936',
      percentage:
        stats.total > 0 ? (stats.maintenance / stats.total) * 100 : 0,
    },
    {
      title: 'Occupancy Rate',
      value: `${stats.occupancyRate}%`,
      icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
      color: '#9f7aea',
      percentage: parseInt(stats.occupancyRate),
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          p: 3,
          borderRadius: 2,
          mb: 4,
          color: 'white',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: { xs: 'wrap', sm: 'nowrap' },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
              Room Status Dashboard
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Real-time occupancy and room availability
            </Typography>
          </Box>

          {onRefresh && (
            <Button
              variant="contained"
              size="small"
              onClick={onRefresh}
              startIcon={<RefreshIcon />}
              sx={{
                background: 'rgba(255,255,255,0.25)',
                color: 'white',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': {
                  background: 'rgba(255,255,255,0.35)',
                },
              }}
            >
              Refresh
            </Button>
          )}
        </Box>
      </Paper>

      <Grid container spacing={2.5}>
        {statCards.map((card, index) => (
          <div key={index} style={{ gridColumn: 'span 1' }}>
            <StatCard {...card} />
          </div>
        ))}
      </Grid>

      {/* Summary Info */}
      <Card
        sx={{
          mt: 4,
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        }}
      >
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Summary
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
              gap: 2,
            }}
          >
            <Box
              sx={{
                p: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: 1,
                color: 'white',
              }}
            >
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Current Occupancy
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>
                {stats.occupied} of {stats.total} rooms
              </Typography>
            </Box>
            <Box
              sx={{
                p: 2,
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                borderRadius: 1,
                color: 'white',
              }}
            >
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Rooms Available
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>
                {stats.available} rooms ready to book
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default RoomDashboard;
