export const getWishlist = () => {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
};

export const addToWishlist = (hotel) => {
  const wishlist = getWishlist();

  const exists = wishlist.find((item) => item.id === hotel.id);

  if (exists) {
    return false;
  }

  wishlist.push(hotel);

  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  return true;
};

export const removeFromWishlist = (id) => {
  const wishlist = getWishlist().filter(
    (item) => item.id !== id
  );

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
};