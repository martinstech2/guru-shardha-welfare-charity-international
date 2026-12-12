import 'server-only';
export function formConfig(){const siteKey=process.env.TURNSTILE_SITE_KEY||'';return {enabled:Boolean(process.env.RESEND_API_KEY&&process.env.CONTACT_FROM_EMAIL&&siteKey&&process.env.TURNSTILE_SECRET_KEY),siteKey}}
