const USD_TO_INR = 83;
export function toINR(usdPrice) {
  const inrPrice = usdPrice * USD_TO_INR;
  return `₹${inrPrice.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
export function getProductImage(productId) {
  return `https://picsum.photos/seed/product${productId}/400/400`;
}
export function categorySlug(category) {
  return category
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/\s+/g, "-");
}
const SLUG_TO_CATEGORY = {
  electronics: "electronics",
  jewelery: "jewelery",
  "mens-clothing": "men's clothing",
  "womens-clothing": "women's clothing",
};
export function categoryFromSlug(slug) {
  return SLUG_TO_CATEGORY[slug] || slug;
}
export function categoryLabel(category) {
  return category.replace(/\b\w/g, (c) => c.toUpperCase());
}
