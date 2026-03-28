import { useEffect, useState } from 'react';
import {
  addToWishlistApi,
  removeFromWishlistApi,
  getWishlistDetailsApi
} from '@/api';
import { toast } from 'react-toastify';

export const useWishlist = (productId: number) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistId, setWishlistId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  /* 🔁 INITIAL CHECK */
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token || token === 'Guest') {
      setLoading(false);
      return;
    }

    const checkWishlist = async () => {
      try {
        const res = await getWishlistDetailsApi();
        if (res?.success && Array.isArray(res.data)) {
          const found = res.data.find(
            (item: any) =>
              Number(item.product_id || item.id) === Number(productId)
          );

          if (found) {
            setIsWishlisted(true);
            setWishlistId(found.wishlistId || found.id);
          }
        }
      } catch (err) {
        console.error('Wishlist check failed', err);
      } finally {
        setLoading(false);
      }
    };

    checkWishlist();
  }, [productId]);

  /* ❤️ TOGGLE WISHLIST */
  const toggleWishlist = async () => {
    const token = localStorage.getItem('authToken');
    if (!token || token === 'Guest') {
      toast.error('Please login to use wishlist');
      return;
    }

    if (actionLoading) return;
    setActionLoading(true);

    try {
      if (isWishlisted && wishlistId) {
        await removeFromWishlistApi(wishlistId);
        setIsWishlisted(false);
        setWishlistId(null);
        toast.success('Removed from wishlist');
      } else {
        const res = await addToWishlistApi(productId);
        if (res?.success) {
          setIsWishlisted(true);
          toast.success('Added to wishlist ❤️');
        }
      }

      // 🔔 Update header wishlist count
      const wishlistRes = await getWishlistDetailsApi();
      if (wishlistRes?.success) {
        window.dispatchEvent(
          new CustomEvent('wishlistUpdated', {
            detail: { count: wishlistRes.data.length }
          })
        );
      }
    } catch (err) {
      toast.error('Wishlist update failed');
    } finally {
      setActionLoading(false);
    }
  };

  return {
    isWishlisted,
    toggleWishlist,
    loading,
    actionLoading
  };
};
