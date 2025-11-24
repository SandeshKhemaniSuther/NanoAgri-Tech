AgriNano Solutions - Web Platform

📌 Project Overview

AgriNano Solutions is a modern React-based web application designed for an agricultural technology firm specializing in nanoparticle delivery systems. This project was developed to meet specific client requirements, focusing on a scientific aesthetic and a robust client support interface.

The application serves two main purposes:

Showcase Technology: Highlight the impact of nano-fertilizers and pesticides.

Client Support Portal: A dedicated interface for clients to submit project requirements, bug reports, and secure credentials.

🚀 Key Features

1. Immersive User Interface

Hero Section: High-quality imagery representing future farming technology.

Responsive Design: Fully optimized for Mobile, Tablet, and Desktop using Tailwind CSS.

Navigation: Smooth tab-based navigation without page reloads.


2. Scientific Content Sections

Technology Tab: Detailed breakdown of Nano-Fertilizers, Pesticides, and Biosensors.

Research Tab: Downloadable resources (Mock PDFs) including the "Nano-Particles in Agriculture" study and Sustainability Reports.


3. 🛠 Support Portal (Client Requirement Implementation)

This section is specifically built to handle the client's intake form requirements:

Business Industry Selector: (Agriculture, Biotech, Education).

Project Context: Options for hosting and project scope.

Bug Reporting Module: Text area for detailed issue description + UI for Screenshot/Video uploads.

Secure Credentials Form: Dynamic input fields that change based on the selected technology:

WordPress: Asks for Admin Username/Password.

Custom Code: Asks for FTP Host/User.

React/Node: Asks for GitHub Repo & Env Variables.


💻 Tech Stack

Framework: React.js (Vite)

Styling: Tailwind CSS (via CDN for immediate deployment stability)

Icons: Lucide-React

State Management: React Hooks (useState, useEffect)


⚙️ Installation & Setup

To run this project locally on your machine, follow these steps:

Prerequisites

Node.js installed (v14 or higher)

npm (Node Package Manager)

Steps

Clone the repository:

git clone [https://github.com/your-username/agrinano-website.git](https://github.com/SandeshKhemaniSuther/NanoAgri-Tech.git))
cd agrinano-website


Install Dependencies:

npm install


Run Development Server:

npm run dev


Open in Browser:
Navigate to http://localhost:5173 to view the application.

📂 Project Structure

agrinano-website/
├── public/              # Static assets (favicons, etc.)
├── src/
│   ├── components/      # (Optional) Reusable components
│   ├── App.jsx          # Main application logic & layout
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # Main HTML file (Tailwind CDN included here)
├── package.json         # Project dependencies and scripts
└── README.md            # Project documentation


🔒 Security Note

The Support Portal form is a frontend demonstration. In a production environment, the credentials and bug reports would be sent to a secure backend server using HTTPS encryption. Currently, the form simulates a successful submission for demonstration purposes.

🤝 Client Delivery Checklist

Theme: Nano-Particles in Agriculture.

Feature: Client Support/Requirement Form implemented.

Input: WordPress/FTP/GitHub credential fields included.

Design: Responsive and modern UI.

Developed by: [Sandesh Khemani]
Date: 23 November 2025
