/**
 * DateVerse Email Notification Configuration
 * -------------------------------------------
 * This sends YOU (the site owner) an email whenever someone finishes
 * planning a date on success.html — with their name, date, time,
 * venue, food choices, and message.
 *
 * SETUP (one-time, ~5 minutes):
 * 1. Go to https://www.emailjs.com and create a free account.
 * 2. Add an Email Service (e.g. connect your Gmail) -> copy the "Service ID".
 * 3. Create an Email Template -> copy the "Template ID".
 *    In the template body, use these variable names (EmailJS will fill them in):
 *      {{user_name}}   -> the person's name
 *      {{target_date}} -> chosen date
 *      {{target_time}} -> chosen time
 *      {{target_venue}}-> chosen venue
 *      {{target_foods}}-> chosen foods (comma separated)
 *      {{target_message}} -> their special note
 *    Set the template's "To email" field to YOUR email address.
 * 4. Go to Account -> General -> copy your "Public Key".
 * 5. Paste all three values below.
 */
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'IuG1XV2_JGY8azhAx',
    SERVICE_ID: 'service_cozmhc4',
    TEMPLATE_ID: 'template_aczanld'
};
