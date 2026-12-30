import "server-only";

function numberFromExistingLink() {
  const link = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim();
  if (!link || !URL.canParse(link)) return null;

  const url = new URL(link);
  if (url.hostname === "wa.me") return url.pathname.replace(/^\/|\/$/g, "");
  if (url.hostname === "api.whatsapp.com" || url.hostname === "web.whatsapp.com") {
    return url.searchParams.get("phone");
  }
  return null;
}

export function getWhatsAppNumber() {
  const configured = process.env.WHATSAPP_NUMBER?.trim() || numberFromExistingLink();
  const number = configured?.replace(/[\s()-]/g, "").replace(/^\+/, "");
  return number && /^[1-9]\d{6,14}$/.test(number) ? number : null;
}

export function getWhatsAppContactHref() {
  return getWhatsAppNumber() ? "/contact/whatsapp" : undefined;
}
