import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { getBannerDetails } from '../api';

const IMAGE_BASE =
  'https://devpanel.online/meenakshi-jewels/ecom/storage/app/public/banner/';

const TrustBanner: React.FC = () => {
  const [banners, setBanners] = useState<any[]>([]);

  /* ================= FETCH FOOTER BANNERS ================= */
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await getBannerDetails();
        const data = res?.data;

        console.log('FOOTER BANNER RESPONSE:', data);

        if (!data?.success || !Array.isArray(data?.data)) return;

        const footerBanners = data.data.filter(
          (b: any) =>
            b.banner_type === 'Footer Banner' &&
            b.published === '1'
        );

        setBanners(footerBanners);
      } catch (err) {
        console.error('Banner fetch error:', err);
      }
    };

    fetchBanners();
  }, []);

  if (!banners.length) return null;

  return (
    <Box
      component="section"
      sx={{
        width: '100vw',
        position: 'relative',
        overflow: 'hidden',
        mb: '40px',
      }}
    >
      {banners.map(banner => (
        <Box
          key={banner.id}
          sx={{
            width: '100%',
            height: { xs: 200, sm: 250, md: 400 },
            position: 'relative',
          }}
        >
          <Box
            component="img"
            src={
              banner.photo.startsWith('http')
                ? banner.photo
                : `${IMAGE_BASE}${banner.photo}`
            }
            alt="Footer Banner"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </Box>
      ))}
    </Box>
  );
};

export default TrustBanner;
