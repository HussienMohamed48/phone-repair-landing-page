# Phone repair landing page (Arabic, RTL)

Arabic name: فيكس

A one-page site for a phone repair shop in Giza: services, starting prices, the repair process, a booking form and an FAQ.

**Live demo:** https://hussien-phone-repair.surge.sh

## What it does

- Hero with the shop's promise: repair in front of you, a written price before work starts, 30-day warranty.
- Service cards for screen, battery, software, charging port, camera and audio, and data transfer.
- Price table with "from" prices and typical repair times.
- Four-step process section, opening hours and address.
- Booking form that builds a WhatsApp message from the device and fault details.
- FAQ accordion and a WhatsApp call to action.

## Tech

- HTML, CSS and vanilla JavaScript.
- Scroll animations with IntersectionObserver. FAQ and form logic in `js/app.js`.

## Run it locally

```bash
python3 -m http.server 8000
```

## Notes

- Sample site: prices, warranty terms and opening hours are demo content.
- The booking form opens WhatsApp with a prefilled message. There is no backend.
