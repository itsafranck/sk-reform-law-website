/**
 * SK REFORM LAW — SITE CONFIGURATION
 * =====================================
 * Edit this file to update social media links, program links, and email settings.
 * Do NOT edit index.html or script.js for these values.
 *
 * ─── HOW TO SET UP EMAIL (EmailJS) ────────────────────────────────────────────
 * 1. Go to https://www.emailjs.com and sign up for a FREE account.
 * 2. Click "Add New Service" → choose Gmail → connect skreformlaw.zoneiii@gmail.com
 *    Note the SERVICE ID (e.g. "service_abc123")
 *
 * 3. Click "Email Templates" → "Create New Template"
 *    TEMPLATE 1 — SK Council Notification:
 *      Subject : New Inquiry from {{from_name}} – {{inquiry_type}}
 *      Body    :
 *        Name      : {{from_name}}
 *        Email     : {{from_email}}
 *        Phone     : {{phone}}
 *        Inquiry   : {{inquiry_type}}
 *        Message   :
 *        {{message}}
 *      To Email  : skreformlaw.zoneiii@gmail.com
 *    Note the TEMPLATE ID (e.g. "template_abc123")
 *
 *    TEMPLATE 2 — Auto-Reply to Sender:
 *      Subject : We received your inquiry – SK Reform Law
 *      Body    :
 *        Dear {{from_name}},
 *        Thank you for reaching out to the SK of Barangay Zone III.
 *        We received your inquiry regarding "{{inquiry_type}}" and will
 *        respond within 2–3 business days.
 *        Maraming salamat po!
 *        — SK Reform Law, Brgy. Zone III
 *      To Email  : {{from_email}}   ← important!
 *    Note this TEMPLATE ID too.
 *
 * 4. Go to Account → API Keys → copy your PUBLIC KEY
 * 5. Fill in the values below under emailjs: { ... }
 * ──────────────────────────────────────────────────────────────────────────────
 */

const SITE_CONFIG = {

  /* ─── SOCIAL MEDIA ───────────────────────────────────────────────────── */
  /* Replace the placeholder URLs with your actual social media page URLs.  */
  /* Leave as '#' to disable a button (it will remain visible but unlinked) */
  social: {
    facebook: 'https://web.facebook.com/profile.php?id=61550582920508',   // e.g. https://fb.com/SKZoneIII
    instagram: 'https://www.instagram.com/YourSKPageHere',
    tiktok: 'https://www.tiktok.com/@YourSKPageHere',
    youtube: '#',  // Leave '#' if you don't have a YouTube channel yet
  },

  /* ─── PROGRAM "LEARN MORE" LINKS ─────────────────────────────────────── */
  /* Set each to a section anchor like '#contact', or a full URL.           */
  programs: {
    education: 'https://web.facebook.com/share/p/1HqoJTUqf5/',
    reformLaw: 'https://web.facebook.com/share/p/18ZHqWzR7K/',
    sports: 'https://web.facebook.com/share/p/15oeVBYSKcZ/',
    environment: 'https://web.facebook.com/share/p/1J63BAod3i/',
    livelihood: 'https://web.facebook.com/share/p/1AoW2gYDVF/',
    culture: 'https://web.facebook.com/share/p/1DAT5Se5s3/',
  },

  /* ─── EMAILJS CREDENTIALS ────────────────────────────────────────────── */
  /* Fill these in after completing the EmailJS setup steps above.           */
  emailjs: {
    publicKey: 'YOUR_PUBLIC_KEY',         // From Account → API Keys
    serviceId: 'YOUR_SERVICE_ID',          // From Email Services
    templateId: 'YOUR_TEMPLATE_ID',         // SK Council notification template
    autoReplyTemplateId: 'YOUR_AUTOREPLY_TEMPLATE',  // Auto-reply to sender template
  },

};
