import React from 'react';
import { Box, Typography } from '@mui/material';

interface DiamondLoaderProps {
  label?: string;
  text?: string;
  fullScreen?: boolean;
  belowHeader?: boolean;
}

const DiamondLoader: React.FC<DiamondLoaderProps> = ({
  label = 'Premium Gems',
  text = 'Loading secure checkout...',
  fullScreen = false,
  belowHeader = false
}) => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: belowHeader ? { xs: 56, md: 80 } : 0, // Header height
        left: 0,
        width: '100%',
        height: belowHeader
          ? { xs: 'calc(100vh - 56px)', md: 'calc(100vh - 80px)' }
          : '100vh',

        // 🔥 IMPORTANT: allow header dropdowns above loader
        zIndex: belowHeader ? 1000 : 1500,

        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: '#ffffff'
      }}
    >
      <Box sx={{ textAlign: 'center' }}>
        {/* 💎 Diamond */}
        <Box
          sx={{
            width: 80,
            height: 70,
            bgcolor: '#103178',
            clipPath:
              'polygon(25% 0%, 75% 0%, 100% 30%, 50% 100%, 0% 30%)',
            position: 'relative',
            overflow: 'hidden',
            margin: '0 auto',
            animation: 'pulse 2s infinite ease-in-out'
          }}
        >
          {/* Reflection sweep */}
          <Box
            sx={{
              position: 'absolute',
              top: '-50%',
              left: '-150%',
              width: '300%',
              height: '200%',
              background:
                'linear-gradient(115deg, transparent 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 70%, transparent 100%)',
              animation: 'sweep 1.8s infinite'
            }}
          />

          {/* Facet line */}
          <Box
            sx={{
              position: 'absolute',
              top: '30%',
              left: 0,
              width: '100%',
              height: 1,
              bgcolor: 'rgba(255,255,255,0.2)'
            }}
          />
        </Box>

        {/* Brand label */}
        <Typography
          sx={{
            mt: 3,
            fontFamily: 'Georgia, serif',
            letterSpacing: '8px',
            textTransform: 'uppercase',
            fontSize: 10,
            color: '#103178'
          }}
        >
          {label}
        </Typography>

        {/* Status text */}
        {text && (
          <Typography
            sx={{
              mt: 1.5,
              fontSize: 12,
              fontWeight: 500,
              color: '#103178',
              opacity: 0.8
            }}
          >
            {text}
          </Typography>
        )}

        {/* Animations */}
        <style>
          {`
            @keyframes sweep {
              0% { left: -150%; }
              100% { left: 150%; }
            }

            @keyframes pulse {
              0%, 100% {
                transform: scale(1);
                filter: drop-shadow(0 0 0 rgba(0,0,0,0));
              }
              50% {
                transform: scale(1.05);
                filter: drop-shadow(0 10px 15px rgba(0,0,0,0.12));
              }
            }
          `}
        </style>
      </Box>
    </Box>
  );
};

export default DiamondLoader;
