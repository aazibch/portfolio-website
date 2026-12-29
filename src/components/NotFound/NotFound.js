import { Box, Typography } from '@mui/material';

const NotFound = () => {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 8
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        color="text.primary"
        textAlign="center"
      >
        The page doesn&apos;t exist.
      </Typography>
    </Box>
  );
};

export default NotFound;
