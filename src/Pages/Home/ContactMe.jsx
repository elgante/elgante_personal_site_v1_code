import emailjs from "@emailjs/browser";
import React, { useState, useEffect } from "react"; // Import useEffect
import EmailIcon from "@mui/icons-material/Email";

// For Local Development:
// Create a .env file in your project root:
// const SERVICE_ID
// const TEMPLATE_ID
// const PUBLIC_KEY

export default function ContactMe() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    emailjs.init({
      publicKey: PUBLIC_KEY,
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage(null);

    const templateParams = {
      from_name: name,
      from_email: email,
      message: message,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then((response) => {
        console.log("Email sent successfully!", response.status, response.text);

        setName("");
        setEmail("");
        setMessage("");

        setStatusMessage({
          type: "success",
          text: "Thank you! Your message has been sent successfully.",
        });
      })
      .catch((error) => {
        console.error("Error while sending email:", error);

        setStatusMessage({
          type: "error",
          text: "Failed to send the message. Please try again later or contact me directly.",
        });
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section id="Contact" className="contact--section">
      <div>
        <h2>Contact Me</h2>
        <br />
        <p className="contact--heading">Let's get connected!</p>
        <br />
        <div className="mt-5 contact--heading">
          <h5 className="mb-3">
            <EmailIcon />{" "}
            <span className="phone-number" style={{ marginLeft: "0.5rem" }}>
              email@gmail.com
            </span>
          </h5>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="contact--form--container">
        <div className="container">
          {/*************** Name Input *****************/}
          <label htmlFor="first-name" className="contact--label">
            <span className="text-md"> Name</span>
            <input
              type="text"
              className="contact--input text-md"
              value={name}
              id="first-name"
              required
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          {/******* Email Input ****************/}
          <label htmlFor="email" className="contact--label">
            <span className="text-md">Email</span>
            <input
              type="email"
              className="contact--input text-md"
              value={email}
              id="email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>

        {/********** Message Textarea ***************/}
        <label htmlFor="message" className="contact--label">
          <span className="text-md">Message</span>
          <textarea
            className="contact--input text-md"
            id="message"
            rows="8"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>

        {/************* User Feedback Status ***************/}
        {statusMessage && (
          <p
            style={{
              color: statusMessage.type === "success" ? "green" : "red",
              marginTop: "1rem",
              fontWeight: "bold",
            }}
          >
            {statusMessage.text}
          </p>
        )}

        {/*************** Submit Button *******************/}
        <div>
          <button
            className="btn btn-primary contact--form--btn"
            type="submit"
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>
    </section>
  );
}
