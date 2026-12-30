import { getWhatsAppNumber } from "@/lib/whatsapp";

const greeting = "Hey Mahesh, I came across your work and wanted to connect!";

export function GET() {
  const number = getWhatsAppNumber();
  const location = number ? `https://wa.me/${number}?text=${encodeURIComponent(greeting)}` : "/#contact";

  return new Response(null, {
    status: 307,
    headers: { Location: location, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
