import React from 'react';
import { Alert as MuiAlert, AlertTitle, Box } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';

/**
 * Alert component with Material-UI
 */
interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  onClose?: () => void;
  dismissible?: boolean;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  message,
  title,
  onClose,
  dismissible = true,
}) => {
  const iconMap = {
    success: <CheckCircleIcon sx={{ fontSize: 24 }} />,
    error: <ErrorIcon sx={{ fontSize: 24 }} />,
    warning: <WarningIcon sx={{ fontSize: 24 }} />,
    info: <InfoIcon sx={{ fontSize: 24 }} />,
  };

  return (
    <MuiAlert
      severity={type}
      onClose={dismissible && onClose ? onClose : undefined}
      icon={iconMap[type]}
      sx={{
        mb: 2,
        borderRadius: 2,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'flex-start',
        '& .MuiAlert-icon': {
          mt: 0.5,
        },
      }}
    >
      {title && <AlertTitle sx={{ fontWeight: 600 }}>{title}</AlertTitle>}
      <Box>{message}</Box>
    </MuiAlert>
  );
};

export default Alert;
