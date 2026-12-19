# Clueone Financial Solutions Website

A responsive React website redesign for Clueone, built with the existing Create React App project structure.

## Pages
- Home (`/#/`): brand introduction, featured services, process overview and contact call to action.
- Our Services (`/#/services`): all ten service categories from the original website.
- Contact (`/#/contact`): contact details and enquiry form.

## Design
- Deep navy, white and restrained gold palette.
- Responsive desktop and mobile navigation.
- Reworked typography, spacing, cards, page headers and footer.
- The former **Our Clients** section and its component files have been removed.

## Run locally

```bash
npm install
npm start
```

Create a production build with:

```bash
npm run build
```

## Important configuration
The contact form retains the existing FormSubmit destination from the original project. Confirm that this mailbox is still the intended recipient before launch. The displayed phone number and email address are also retained from the supplied project; replace them if Clueone has new official contact details.

The new domain `clueone.org` is not configured in this project or connected to hosting. Configure the domain and deployment provider separately when ready.
