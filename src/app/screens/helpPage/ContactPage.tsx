import { FormEvent, useState } from "react";
import { Box, Button } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

/**
 * Aloqa formasi. Backend'da hozircha "contact" API yo'q,
 * shuning uchun xabar faqat frontend'da "yuborildi" deb ko'rsatiladi.
 */
export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setName("");
    setEmail("");
    setMessage("");
    sweetTopSmallSuccessAlert("Message sent! We will reply soon.", 1500);
  };

  return (
    <TabPanel value="3">
      <Box className="contact-card">
        <div className="contact-head">Contact us</div>
        <div className="contact-sub">
          Questions about an order or a product? Write to us below.
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            placeholder="How can we help?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <Box className="contact-actions">
            <Button type="submit" variant="contained" className="send-btn">
              Send
            </Button>
          </Box>
        </form>
      </Box>
    </TabPanel>
  );
}
