import React, { useState } from 'react';
import {
  Card,
  TextField,
  Button,
  Grid,
  Typography,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import { SearchCriteria, RoomCategory } from '../../types';
import { DateUtils } from '../../utils';

/**
 * Room search component with Material-UI
 */
interface RoomSearchProps {
  onSearch: (criteria: SearchCriteria) => void;
  isLoading?: boolean;
}

export const RoomSearch: React.FC<RoomSearchProps> = ({
  onSearch,
  isLoading = false,
}) => {
  const [criteria, setCriteria] = useState<SearchCriteria>({
    checkInDate: new Date(),
    checkOutDate: DateUtils.addDays(new Date(), 1),
    numberOfGuests: 1,
  });

  const handleSearch = () => {
    onSearch(criteria);
  };

  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCriteria({
      ...criteria,
      checkInDate: new Date(e.target.value),
    });
  };

  const handleCheckOutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCriteria({
      ...criteria,
      checkOutDate: new Date(e.target.value),
    });
  };

  const roomCategories = [
    { value: RoomCategory.SINGLE, label: 'Single' },
    { value: RoomCategory.DOUBLE, label: 'Double' },
    { value: RoomCategory.SUITE, label: 'Suite' },
    { value: RoomCategory.DELUXE, label: 'Deluxe' },
    { value: RoomCategory.STUDIO, label: 'Studio' },
  ];

  return (
    <Paper
      component={Card}
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: { xs: 2, sm: 3, md: 4 },
        borderRadius: 3,
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
        mb: 4,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          mb: 3,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <SearchIcon />
        Find Your Perfect Room
      </Typography>

      <Grid
        container
        spacing={2}
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
            lg: 'repeat(5, 1fr)',
          },
          gap: 2,
        }}
      >
        {/* Check-in Date */}
        <TextField
          type="date"
          label="Check-in Date"
          value={DateUtils.formatDate(criteria.checkInDate)}
          onChange={handleCheckInChange}
          slotProps={{
            htmlInput: {
              min: DateUtils.formatDate(new Date()),
            },
            inputLabel: { shrink: true },
          }}
          sx={{
            backgroundColor: 'white',
            borderRadius: 1,
            '& .MuiOutlinedInput-root': {
              height: 56,
            },
          }}
          fullWidth
        />

        {/* Check-out Date */}
        <TextField
          type="date"
          label="Check-out Date"
          value={DateUtils.formatDate(criteria.checkOutDate)}
          onChange={handleCheckOutChange}
          slotProps={{
            htmlInput: {
              min: DateUtils.formatDate(DateUtils.addDays(new Date(), 1)),
            },
            inputLabel: { shrink: true },
          }}
          sx={{
            backgroundColor: 'white',
            borderRadius: 1,
            '& .MuiOutlinedInput-root': {
              height: 56,
            },
          }}
          fullWidth
        />

        {/* Guests */}
        <TextField
          type="number"
          label="Guests"
          slotProps={{
            htmlInput: { min: 1, max: 10 },
            input: {
              startAdornment: <PersonIcon sx={{ mr: 1, color: 'gray' }} />,
            },
          }}
          value={criteria.numberOfGuests || 1}
          onChange={(e) =>
            setCriteria({
              ...criteria,
              numberOfGuests: parseInt(e.target.value),
            })
          }
          sx={{
            backgroundColor: 'white',
            borderRadius: 1,
            '& .MuiOutlinedInput-root': {
              height: 56,
            },
          }}
          fullWidth
        />

        {/* Room Category */}
        <FormControl
          fullWidth
          sx={{
            backgroundColor: 'white',
            borderRadius: 1,
          }}
        >
          <InputLabel>Room Type</InputLabel>
          <Select
            label="Room Type"
            value={criteria.roomCategory || ''}
            onChange={(e) =>
              setCriteria({
                ...criteria,
                roomCategory: (e.target.value as RoomCategory) || undefined,
              })
            }
            sx={{
              height: 56,
            }}
          >
            <MenuItem value="">
              <em>Any</em>
            </MenuItem>
            {roomCategories.map((cat) => (
              <MenuItem key={cat.value} value={cat.value}>
                {cat.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Search Button */}
        <Button
          variant="contained"
          size="large"
          onClick={handleSearch}
          disabled={isLoading}
          sx={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            fontWeight: 700,
            height: 56,
            borderRadius: 1,
            textTransform: 'none',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            '&:hover:not(:disabled)': {
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 24px rgba(245, 87, 108, 0.4)',
            },
            '&:disabled': {
              opacity: 0.6,
            },
          }}
          fullWidth
        >
          {isLoading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            <>
              <SearchIcon sx={{ mr: 1 }} />
              Search
            </>
          )}
        </Button>
      </Grid>
    </Paper>
  );
};

export default RoomSearch;
