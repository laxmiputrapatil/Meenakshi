// export const BASE_URL = 'http://localhost:3012';

import axios from "axios";

// export const BASE_URL = 'http://192.168.1.103:3012';

// export const BASE_URL = 'http://192.168.1.103/projects/ecomThridle2';

export const BASE_URL = 'https://devpanel.online/meenakshi-jewels/api';

//  export const BASE_URL = 'https://meenakshijewels.com/api/';

const api = axios.create({
  baseURL: BASE_URL,
});

// 🔥 GLOBAL RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('API Error:', error);

    // ✅ If unauthorized OR server error
    if (
      error.response?.status === 401 ||
      error.response?.status === 403 ||
      error.response?.status === 500
    ) {
      localStorage.removeItem('authToken');

      // 🔥 Redirect to login
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);


async function postPublic(programType, payload = {}) {
  console.log('API HIT:', programType);

  const response = await fetch(`${BASE_URL}/api/public/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ programType, ...payload })
  });

  console.log('STATUS:', response.status);
  return response.json();
}


async function postCart(payload) {
  const token = localStorage.getItem('authToken') || 'Guest' // 👈 IMPORTANT

  const response = await fetch(`${BASE_URL}/api/cart/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}` // 👈 REQUIRED
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}



async function postAuth(endpoint, payload) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

export const getProductDetails = async (pagenumber, filters) => {
  const page = Number(pagenumber) || 1;
  const formData = new FormData();

  formData.append('programType', 'getProductDetails');
  formData.append('authToken', localStorage.getItem('authToken') || 'Guest');
  formData.append('page', page.toString());
  formData.append('limit', '12');

  if (filters) {
    if (filters.min) formData.append('min', filters.min);
    if (filters.max) formData.append('max', filters.max);
    if (filters.carat_min) formData.append('min_carat', filters.carat_min);
    if (filters.carat_max) formData.append('max_carat', filters.carat_max);
    if (filters.ratti_min) formData.append('min_ratti', filters.ratti_min);
    if (filters.ratti_max) formData.append('max_ratti', filters.ratti_max);
    if (filters.searchTerm) formData.append('search', filters.searchTerm);

    // Category
    if (filters.category?.length > 0) {
      filters.category.forEach((cat, index) => {
        formData.append(`category[${index}]`, cat);
      });
    }
    // Sub sub category
// ATTEMPT 1 - try this first
// REMOVE all the old sub category code and replace with this:

// Combine both into same array
// ✅ Correct: send full array
if (filters.sub_category_id?.length > 0) {
  filters.sub_category_id.forEach((id, i) => {
    formData.append(`sub_category_id[${i}]`, id);
  });
}

if (filters.sub_sub_category_id?.length > 0) {
  filters.sub_sub_category_id.forEach((id, i) => {
    formData.append(`sub_sub_category_id[${i}]`, id);
  });
}

    // Brand
    if (filters.brand?.length > 0) {
      filters.brand.forEach((v, i) => formData.append(`brand[${i}]`, v));
    }

    // Clarity
    if (filters.clarity?.length > 0) {
      filters.clarity.forEach((v, i) => formData.append(`clarity[${i}]`, v));
    }

    // Color Grade
    if (filters.color_grade?.length > 0) {
      filters.color_grade.forEach((v, i) => formData.append(`color_grade[${i}]`, v));
    }

    // Cut
    if (filters.cut?.length > 0) {
      filters.cut.forEach((v, i) => formData.append(`cut[${i}]`, v));
    }

    // Shape
    if (filters.shape?.length > 0) {
      filters.shape.forEach((v, i) => formData.append(`shape[${i}]`, v));
    }

    // Origin
    if (filters.origin?.length > 0) {
      filters.origin.forEach((v, i) => formData.append(`origin[${i}]`, v));
    }

    // Certification
    if (filters.certification?.length > 0) {
      filters.certification.forEach((v, i) => formData.append(`certification[${i}]`, v));
    }

    // Treatment
    if (filters.treatment?.length > 0) {
      filters.treatment.forEach((v, i) => formData.append(`treatment[${i}]`, v));
    }

    // Hardness
    if (filters.hardness?.length > 0) {
      filters.hardness.forEach((v, i) => formData.append(`hardness[${i}]`, v));
    }

    // Refractive Index
    if (filters.refractive_index?.length > 0) {
      filters.refractive_index.forEach((v, i) => formData.append(`refractive_index[${i}]`, v));
    }
  }

  console.log("📤 FormData entries:");
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  const response = await axios.post(
    `${BASE_URL}/ecom/products`,
    formData,
    {
      headers: {
        Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
      }
    }
  );

  return response;
};

export const getProductDetails2 = async () => {
  const formData = new FormData();
  formData.append('programType', 'getProductDetails');
  formData.append('authToken', localStorage.getItem('authToken') || 'Guest');
  // formData.append('featured', "yes");



  const response = await axios.post(
    `${BASE_URL}/ecom/products`,
    formData, {

    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
    },

  }
  );

  // console.log("rss", response)

  return response;
};

export const getProductDetails3 = async () => {
  const formData = new FormData();
  formData.append('programType', 'getProductDetails');
  formData.append('authToken', localStorage.getItem('authToken') || 'Guest');
  formData.append('featured', "yes");



  const response = await axios.post(
    `${BASE_URL}/ecom/products`,
    formData, {

    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
    },

  }
  );

  // console.log("rss", response)

  return response;
};

export const getProductOverview = async (productId) => {
  const authToken = localStorage.getItem('authToken') || 'Guest';

  const formData = new FormData();
  formData.append('programType', 'productOverview');
  formData.append('authToken', authToken);
  formData.append('productId', String(productId));

  const response = await axios.post(
    `${BASE_URL}/ecom/products`,
    formData, {

    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
    },
  }
  );

  console.log("details", response)

  return response;
};

export const getCategoryDetails = async () => {
  const formData = new FormData();
  formData.append('programType', 'getCategoryDetails');
  formData.append('authToken', localStorage.getItem('authToken') || 'Guest');

  const response = await axios.post(
    `${BASE_URL}/ecom/category`,
    formData, {

    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
    },

  }
  );

  return response;
};

export const getBannerDetails = async () => {
  const formData = new FormData();
  formData.append('programType', 'getBannerDetails');
  formData.append('authToken', localStorage.getItem('authToken') || 'Guest');
  formData.append('type', 'Main Banner');
  formData.append('type', 'Footer Banner') // optional but recommended

  const response = await axios.post(
    `${BASE_URL}/ecom/banner`,
    formData, {

    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
    },

  }
  );

  // console.log("eeeeee", response)

  return response;
};




export const addToCartApi = async (productId, qty) => {
  console.log("pppp", productId);
  const authToken = localStorage.getItem('authToken') || 'Guest'

  const formData = new FormData();
  formData.append('programType', 'addToCart');
  formData.append('authToken', authToken || '');
  formData.append('productId', String(productId));
  formData.append('qty', String(qty));

  const res = await fetch(`${BASE_URL}/ecom/order`, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh', // ✅ API KEY
    },
    body: formData,
  });

  // 🔥 SAFETY CHECK
  const text = await res.text();

  try {
    return JSON.parse(text);
  } catch {
    console.error('❌ Add to cart non-JSON response:', text);
    throw new Error('Invalid server response');
  }
};





export const getCartDetailsApi = async () => {
  const authToken = localStorage.getItem('authToken') || 'Guest'

  const formData = new FormData();
  formData.append('programType', 'getCartDetails');
  formData.append('authToken', authToken || '');

  const res = await fetch(`${BASE_URL}/ecom/order`, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
    },
    body: formData,
  });

  return res.json();
};


export const removeFromCartApi = async (cartId) => {
  const authToken = localStorage.getItem('authToken') || 'Guest'

  const formData = new FormData();
  formData.append('programType', 'removeProductFromCart');
  formData.append('authToken', authToken || '');
  formData.append('cartId', String(cartId));

  const res = await fetch(`${BASE_URL}/ecom/order`, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
    },
    body: formData,
  });

  return res.json();
};


export const updateCartQtyApi = async (productId, qty) => {
  const authToken = localStorage.getItem('authToken') || 'Guest';

  const formData = new FormData();
  formData.append('programType', 'addToCart');
  formData.append('authToken', authToken);
  formData.append('productId', String(productId));
  formData.append('qty', String(qty));

  console.log('📦 Update Qty FormData:', {
    programType: 'addToCart',
    authToken,
    productId,
    qty
  });

  const res = await fetch(
    `${BASE_URL}/ecom/order`,
    {
      method: 'POST',
      headers: {
        Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
      },
      body: formData

    }
  );

  return res.json();
};


export const sendOtpApi = async (phone) => {
  const formData = new FormData();
  formData.append('phone', phone); // ONLY 10 digits
  formData.append('programType', 'verifyAndSendOTP');

  console.log(phone)

  const response = await axios.post(`${BASE_URL}/auth/login_register`, formData);



  return response
};


export const verifyOtpApi = async (username, otp) => {
  const formData = new FormData();
  formData.append('username', username); // or phone if backend expects phone
  formData.append('otp', otp);
  formData.append('programType', 'verifyOtp');



  const response = await axios.post(
    `${BASE_URL}/auth/login_register`,
    formData
  );
  console.log("ooo", response)

  return response;
};

// Sub + Sub-Sub Categories
export const getSubAndSubSubCategory = async (categoryId) => {
  const authToken = localStorage.getItem('authToken') || 'Guest'

  const formData = new FormData();
  formData.append('programType', 'getSubAndSubSubCategory');
  formData.append('authToken', authToken || 'Guest');
  formData.append('id', String(categoryId));

  console.log('📂 GetSubAndSubSubCategory FormData:', {
    programType: 'getSubAndSubSubCategory',
    id: categoryId,
    hasAuthToken: Boolean(authToken),
  });

  const res = await fetch(`${BASE_URL}/ecom/category`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer kasejfksjdhfywterjwefbdskgfhsdfjh`,
    },
    body: formData,
  });

  return res.json();
};



/* ===========================
   SHIPPING ADDRESS
=========================== */

// ADD ADDRESS
export const addShippingAddressApi = async ({
  f_name,
  l_name,
  phone,
  address,
  city,
  zip,
  country
}) => {
  return postUser('addShippingAddress', {
    f_name,
    l_name,
    phone,
    address,
    city,
    zip,
    country
  });
};

// UPDATE ADDRESS
export const updateShippingAddressApi = async ({
  address_id,
  f_name,
  l_name,
  phone,
  address,
  city,
  zip,
  country
}) => {
  return postUser('updateShippingAddress', {
    address_id,
    f_name,
    l_name,
    phone,
    address,
    city,
    zip,
    country
  });
};

// GET ADDRESS LIST
export const getShippingAddressDetailsApi = async () => {
  return postUser('getShippingAddressDetails');
};

// DELETE ADDRESS
export const deleteShippingAddressApi = async (address_id) => {
  return postUser('deleteShippingAddress', {
    address_id
  });
};

// ===========================
// WISHLIST
// ===========================



const BEARER_TOKEN = 'kasejfksjdhfywterjwefbdskgfhsdfjh';

/* ================= ADD TO WISHLIST ================= */

export const addToWishlistApi = async (productId) => {
  const authToken = localStorage.getItem('authToken')

  if (!authToken) {
    return { success: false, message: 'Not authenticated' };
  }

  const formData = new FormData();
  formData.append('programType', 'addToWishlist');
  formData.append('authToken', authToken);
  formData.append('productId', String(productId));

  console.log('❤️ AddToWishlist FormData:', {
    programType: 'addToWishlist',
    productId,
  });

  const res = await fetch(`${BASE_URL}/ecom/wishlist`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${BEARER_TOKEN}`,
    },
    body: formData,
  });

  return res.json();
};

/* ================= CHECK PRODUCT IN WISHLIST ================= */

export const checkProductIsInWishlistApi = async (productId) => {
  const authToken = localStorage.getItem('authToken');

  if (!authToken || authToken === 'Guest') {
    return { success: false, isWishlisted: false };
  }

  const formData = new FormData();
  formData.append('programType', 'checkProductIsInWishlist');
  formData.append('authToken', authToken);
  formData.append('productId', String(productId));

  const res = await fetch(`${BASE_URL}/ecom/wishlist`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${BEARER_TOKEN}`,
    },
    body: formData,
  });

  const result = await res.json();

  return {
    ...result,
    isWishlisted: result?.success === true,  // ✅ FIXED
  };
};



/* ================= GET WISHLIST DETAILS ================= */

export const getWishlistDetailsApi = async () => {
  const authToken = localStorage.getItem('authToken') || 'Guest'

  if (!authToken) {
    return { success: false, data: [] };
  }

  const formData = new FormData();
  formData.append('programType', 'getWishlistDetails');
  formData.append('authToken', authToken);

  // console.log('📥 GetWishlistDetails FormData:', {
  //   programType: 'getWishlistDetails',
  // });

  const res = await fetch(`${BASE_URL}/ecom/wishlist`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${BEARER_TOKEN}`,
    },
    body: formData,
  });

  return res.json();
};

/* ================= REMOVE FROM WISHLIST ================= */

export const removeFromWishlistApi = async (wishlistId) => {
  const authToken = localStorage.getItem('authToken') || 'Guest'

  if (!authToken) {
    return { success: false, message: 'Not authenticated' };
  }

  const formData = new FormData();
  formData.append('programType', 'removeFromWishlist');
  formData.append('authToken', authToken);
  formData.append('wishlistId', String(wishlistId));

  console.log('🗑️ RemoveFromWishlist FormData:', {
    programType: 'removeFromWishlist',
    wishlistId,
  });

  const res = await fetch(`${BASE_URL}/ecom/wishlist`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${BEARER_TOKEN}`,
    },
    body: formData,
  });

  return res.json();
};




export const getOrderStatusHistoryApi = async (orderId) => {
  console.log(orderId);
  if (!orderId) {
    return { success: false, data: [] };
  }

  const payload = {
    programType: 'orderStatusHistory',
    orderId: Number(orderId)
  };

  console.log('🚚 Order Status History Payload:', payload);

  return postCart(payload);
};

export const getOrderHistoryApi = async (orderId) => {
  const payload = {
    programType: 'orderOverview'
  };

  if (orderId) {
    payload.orderId = Number(orderId); // 👈 BACKEND EXPECTS orderId
  }

  console.log('📦 Order Overview Payload:', payload);

  return postCart(payload);
};

export const addReviewApi = async ({
  productId,
  starts,
  review,
  order_id
}) => {
  const token = localStorage.getItem('authToken') || 'Guest'

  if (!token) {
    return { success: false, message: 'Not authenticated' };
  }

  const payload = {
    productId: Number(productId),
    starts: Number(starts),
    review,
    order_id: Number(order_id)
  };

  console.log('📝 Add Review Payload:', payload);

  const res = await fetch(`${BASE_URL}/api/review/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}` // 🔐 REQUIRED
    },
    body: JSON.stringify(payload)
  });

  return res.json();
};

export const getProductReviewsApi = async (productId) => {
  if (!productId) {
    return { success: false, data: [] };
  }

  console.log('⭐ Fetch Reviews for Product:', productId);

  const res = await fetch(`${BASE_URL}/api/review/${productId}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json'
    }
  });

  return res.json();
};

export const getAllBlogs = async () => {
  const authToken = localStorage.getItem('authToken') || 'Guest';

  const formData = new FormData();
  formData.append('programType', 'getAllBlogs');
  formData.append('authToken', authToken);

  const response = await axios.post(
    `${BASE_URL}/ecom/blogs`,
    formData, {

    headers: {
      Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh'
    },

  }
  );

  return response;
};

export const initAuthToken = () => {
  const token = localStorage.getItem('authToken');

  if (!token) {
    localStorage.setItem('authToken', 'Guest');
    console.log('👤 Guest token initialized');
  }
};

export const searchProductsApi = async (searchQuery) => {
  const authToken = localStorage.getItem('authToken') || 'Guest';

  const formData = new FormData();
  formData.append('programType', 'getProductDetails');
  formData.append('authToken', authToken);
  formData.append('searchTerm', searchQuery);

  const response = await axios.post(
    `${BASE_URL}/ecom/products`,
    formData,
    {
      headers: {
        Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
      },
    }
  );

  return response.data;
};

export const getProductsByCategoryApi = async (slug) => {
  const authToken = localStorage.getItem('authToken') || 'Guest';

  const formData = new FormData();
  formData.append('programType', 'getProductDetails');
  formData.append('authToken', authToken);
  formData.append('slug', String(slug));

  const response = await axios.post(
    `${BASE_URL}/ecom/products`,
    formData,
    {
      headers: {
        Authorization: 'Bearer kasejfksjdhfywterjwefbdskgfhsdfjh',
      },
    }
  );

  return response;
};

export const getAvailableCategories = async () => {
  const response = await getCategoryDetails();
  console.log('📋 Available Categories:', response?.data?.data);
  return response;
};



