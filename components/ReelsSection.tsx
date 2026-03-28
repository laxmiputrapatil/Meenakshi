import React, { useRef, useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Avatar,
  IconButton,
  Stack
} from '@mui/material';
import { Heart, MessageCircle, Share2, Play } from 'lucide-react';

const REELS = [
  {
    id: 1,
    video: "https://videos.pexels.com/video-files/5359723/5359723-uhd_2560_1440_25fps.mp4",
    poster: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600",
    user: "Sophia L.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
    desc: "Loving my new solitaire! 💍",
    likes: "1.2k"
  },
  {
    id: 2,
    video: "https://videos.pexels.com/video-files/7653556/7653556-uhd_2732_1440_25fps.mp4",
    poster: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600",
    user: "Lumière Official",
    avatar: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=100",
    desc: "Summer Collection Sneak Peek ✨",
    likes: "4.5k"
  },
  {
    id: 3,
    video: "https://videos.pexels.com/video-files/4936306/4936306-uhd_2560_1440_25fps.mp4",
    poster: "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&q=80&w=600",
    user: "Emma W.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100",
    desc: "The sparkle is real ✨",
    likes: "892"
  }
];

const LOOP_REELS = [...REELS, ...REELS];

const ReelsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const [isHovering, setIsHovering] = useState(false);

  /* -------- CONTINUOUS ANIMATION WITH PAUSE ON HOVER -------- */
  useEffect(() => {
    const normalSpeed = 0.4;
    
    let animationFrameId: number;
    let lastTimestamp = 0;

    const animate = (timestamp: number) => {
      if (!trackRef.current) return;

      // Only move when NOT hovering
      if (!isHovering) {
        if (lastTimestamp) {
          const delta = Math.min(100, timestamp - lastTimestamp);
          const speedMultiplier = delta / 16.67;
          const actualSpeed = normalSpeed * speedMultiplier;
          
          offsetRef.current -= actualSpeed;

          const trackWidth = trackRef.current.scrollWidth / 2;

          if (Math.abs(offsetRef.current) >= trackWidth) {
            offsetRef.current = 0;
          }

          trackRef.current.style.transform = `translateX(${offsetRef.current}px)`;
        }
        
        lastTimestamp = timestamp;
      } else {
        // When hovering, keep lastTimestamp to avoid speed jump
        lastTimestamp = timestamp;
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isHovering]); // Re-run when hover state changes

  const handleTrackMouseEnter = () => setIsHovering(true);
  const handleTrackMouseLeave = () => setIsHovering(false);

  return (
    <Box component="section" sx={{ py: 10, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <Typography variant="h3">Client Stories</Typography>
        </Box>

        <Box sx={{ overflow: 'hidden', width: '100%' }}>
          <Box
            ref={trackRef}
            onMouseEnter={handleTrackMouseEnter}
            onMouseLeave={handleTrackMouseLeave}
            sx={{
              display: 'flex',
              gap: 3,
              willChange: 'transform'
            }}
          >
            {LOOP_REELS.map((reel, index) => (
              <Box
                key={`${reel.id}-${index}`}
                sx={{
                  flex: '0 0 auto',
                  width: 300,
                  height: 533,
                  borderRadius: 4,
                  overflow: 'hidden',
                  position: 'relative',
                  bgcolor: 'black',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    zIndex: 1
                  }
                }}
              >
                <Box
                  component="video"
                  loop
                  muted
                  playsInline
                  poster={reel.poster}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                >
                  <source src={reel.video} type="video/mp4" />
                </Box>

                <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
                  <Play size={22} color="white" fill="white" />
                </Box>

                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    width: '100%',
                    p: 2,
                    color: 'white',
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.9), transparent)'
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <Avatar src={reel.avatar} sx={{ width: 32, height: 32 }} />
                    <Typography fontWeight="bold">{reel.user}</Typography>
                  </Stack>

                  <Typography variant="body2" mb={1}>
                    {reel.desc}
                  </Typography>

                  <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" spacing={0.5}>
                      <Heart size={18} />
                      <Typography variant="caption">{reel.likes}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <IconButton size="small" sx={{ color: 'white' }}>
                        <MessageCircle size={18} />
                      </IconButton>
                      <IconButton size="small" sx={{ color: 'white' }}>
                        <Share2 size={18} />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ReelsSection;