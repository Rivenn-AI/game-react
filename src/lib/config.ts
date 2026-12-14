import { Member } from "./types/member";
import { Product } from "./types/product";
import { CartItem } from "./types/cart";

export const serverApi: string = `${import.meta.env.VITE_API_URL}`;

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fulfill all inputs!",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
  error7: "There are no more pieces in stock!",
  error8: "The name cannot be empty!",
  error9: "The phone number needs 9 to 15 digits!",
  error10: "The password needs at least 8 characters!",
  error11: "Please enter a correct email address!",
  error12: "The two passwords are different!",
  error6: "You can compare up to 4 products!",
};

export const PHONE_FORMAT = /^\+?([ -]?[0-9]){9,15}$/;
export const EMAIL_FORMAT = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;
export const MIN_PASSWORD_LENGTH = 8;

export const imageUrl = (path: string) => `${serverApi}/${path}`;

export const memberImageUrl = (member: Member) =>
  member.memberImage ? imageUrl(member.memberImage) : "/icons/default-user.svg";

export const getSalePrice = (product: Product): number => {
  const discount = product.productDiscount ?? 0;
  return Math.round(product.productPrice * (100 - discount)) / 100;
};

export const toCartItem = (product: Product): CartItem => ({
  _id: product._id,
  quantity: 1,
  name: product.productName,
  price: getSalePrice(product),
  image: product.productImages[0],
  stock: product.productLeftCount,
});
