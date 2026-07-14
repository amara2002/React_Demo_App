import React from 'react';
import { Alert, Box } from '@mui/material';

const ErrorMessage = ({ message, severity = 'error' }) => {
  return (
    <Box sx={{ my: 2 }}>
      <Alert severity={severity}>
        {message || 'An error occurred. Please try again.'}
      </Alert>
    </Box>
  );
};

export default ErrorMessage;