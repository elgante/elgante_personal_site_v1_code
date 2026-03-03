# elgante - Personal Portfolio Site

A personal website and portfolio built with React, that serves as a platform to showcase projects and skills.

## Key Features

- **Responsive Design:** Optimized for desktop, tablet, and mobile views.
- **Component-Based Architecture:** Structured with reusable React components for maintainability.
- **Contact Form:** Integrated with **EmailJS** for secure, serverless email handling.
- **Smooth Navigation:** Utilizes `react-router-dom` and `react-scroll` for seamless user experience.
- **Custom Imagery:** Hero and About images were **specially created** for this site.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm (or yarn) installed on your system.

1.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

2.  **Set up Environment Variables (for EmailJS):**
    For the contact form to work, you need to create a file named `.env` in the root directory and add your EmailJS credentials:

    ```env
    # .env file
    REACT_APP_EMAILJS_SERVICE_ID=your_service_id
    REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
    REACT_APP_EMAILJS_USER_ID=your_public_key
    ```

    (These keys are available after registering and setting up a service on the [EmailJS website](https://www.emailjs.com/).)

### Running the Project

Start the development server:

```bash
npm start
# or
yarn start
```
