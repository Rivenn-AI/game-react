// Vite'da env o'zgaruvchilari import.meta.env orqali o'qiladi (CRA'dagi process.env o'rniga)
export const serverApi: string = `${import.meta.env.VITE_API_URL}`;

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fulfill all inputs!",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
  error6: "You can compare up to 4 products!",
};
