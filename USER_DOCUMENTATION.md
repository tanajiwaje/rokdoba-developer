# Rokdoba Website — User Guide

## Overview
Rokdoba is a responsive landing page built with React, Vite, Tailwind CSS, and animation support. It showcases a construction supply and rental business with the following sections:

- Home / Hero
- Services
- About
- Gallery
- Contact
- Footer

The site also supports English and Marathi translations.

## What users can do

### Navigation
- Use the top navigation menu to jump to sections: Home, Services, About, Gallery, Contact.
- On desktop the full menu appears in the header.
- On mobile the menu appears behind the hamburger icon.

### Language switch
- Change language between English and Marathi using the language button in the header.

### Call and WhatsApp actions
- In the hero section, users can:
  - Call the business using the phone button.
  - Open WhatsApp chat using the WhatsApp button.

### Contact information
- The contact section lists:
  - Owner name
  - Address
  - Phone number
  - WhatsApp link

## Section details

### Hero
- Displays the company title, subtitle, description, and call-to-action buttons.
- Includes a construction-related hero image.

### Services
- Shows four service cards:
  - JCB Rental
  - Tractor Rental
  - Sand Supply
  - Construction Material
- Each card includes an image and service text.

### About
- Describes the business strengths.
- Lists benefits such as reliable service, affordable pricing, quick availability, and experienced drivers.

### Gallery
- Shows a grid of construction-related images.
- Designed to present the company’s equipment and work.

### Contact
- Contains business contact details and a visual background image.

## Mobile behavior
- The mobile menu opens from the hamburger icon and shows the same section links as desktop.
- Fixed header support ensures section anchors land in the correct visible position.
- The hero call/WhatsApp button block can be hidden on mobile to simplify the smaller screen layout.

## How to use the site locally

### Prerequisites
- Install Node.js (Recommend current LTS version).

### Run the site
1. Open the project folder in a terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the site in your browser at `http://localhost:3000/`.

## Notes for users
- The site is designed to be responsive across desktop and mobile.
- The navigation links should scroll to the right section.
- If a section does not align correctly on mobile, the app uses built-in offset styles to compensate for the fixed header.

## Additional information
- There is no login or backend in the current project. It is a static marketing-style site.
- Images are loaded from online URLs and can be updated by the developer if needed.
