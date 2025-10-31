# Sinmoy Konwar - Professional Portfolio

This is a clean, responsive, multi-page professional portfolio website. It is built with HTML, Tailwind CSS (using the play CDN), and AOS (Animate on Scroll) for modern animations.

## Project Structure

/
|
|-- index.html (Home/Hero Page)
|-- about.html (About Me Page)
|-- projects.html (Projects Page)
|-- skills.html (Skills Page)
|-- contact.html (Contact Form Page)
|-- 3d-example.html (Demo of advanced 3D scroll)
|-- README.md
|
|-- assets/
|-- css/
| |-- style.css (All custom CSS)
|
|-- js/
|-- main.js (All JavaScript logic + AOS init)

## How to Customize

1.  **Hero Image**: In `index.html`, replace the `https://placehold.co/150x150/4f46e5/ffffff?text=SK` link with a real image of yourself (e.g., `assets/images/profile.jpg`).
2.  **Footer Links**: In all `.html` files, find the `<footer>` section and replace the `href="#"` links with your actual LinkedIn and GitHub URLs.
3.  **Email**: In all `.html` files, update the footer's `mailto:` link. In `contact.html`, you will need to wire up the form to a service like Formspree or Netlify Forms to receive messages.
4.  **Projects**: In `projects.html`, update the placeholder cards with your real projects, images, and links.
5.  **3D Example**: The `3d-example.html` file is a standalone demo. You can use the techniques inside it to build a new, more advanced landing page later.
