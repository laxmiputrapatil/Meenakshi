import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { getBannerDetails } from '../api';

const BANNER_IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/banner/';

interface BannerSlide {
  id: string;
  image: string;
  link?: string;
}

const Hero: React.FC = () => {
  const [slides, setSlides] = useState<BannerSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH BANNERS ================= */
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await getBannerDetails();
        const data = response?.data;

        console.log('BANNER RESPONSE:', data);

        if (!data?.success || !Array.isArray(data?.data)) return;

        const mainBanners = data.data
          .filter(
            (item: any) =>
              item.banner_type === 'Main Banner' &&
              item.published === '1'
          )
          .map((item: any) => ({
            id: item.id,
            image: item.photo.startsWith('http')
              ? item.photo
              : `${BANNER_IMAGE_BASE}${item.photo}`,
            link: item.url || undefined
          }));

        setSlides(mainBanners);
      } catch (err) {
        console.error('Error fetching banners:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  /* ================= AUTOPLAY ================= */
  useEffect(() => {
    if (!slides.length) return;

    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [slides]);

  if (loading || !slides.length) return null;

  const slide = slides[currentSlide];

  return (
    <Box
      sx={{
        position: 'relative',
        width: { xs: 'calc(100% - 32px)', md: 'calc(100% - 48px)' },
        mx: 'auto',
        mt: 5,
        borderRadius: '20px',
        overflow: 'hidden',
        minHeight: { md: 500 },
        // boxShadow: '0 10px 40px -10px rgba(0,0,0,0.25)'
      }}
    >
      {/* BANNER IMAGE */}
      <Box
        component="img"
        src={slide.image}
        alt="Hero Banner"
        onClick={() =>
          slide.link && window.open(slide.link, '_self')
        }
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          cursor: slide.link ? 'pointer' : 'default'
        }}
      />

      {/* INDICATORS */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 1.5,
          zIndex: 10
        }}
      >
        {slides.map((_, idx) => (
          <Box
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            sx={{
              width: currentSlide === idx ? 36 : 8,
              height: 4,
              borderRadius: 2,
              cursor: 'pointer',
              bgcolor:
                currentSlide === idx
                  ? '#fff'
                  : 'rgba(255,255,255,0.5)',
              transition: '0.3s'
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Hero;
