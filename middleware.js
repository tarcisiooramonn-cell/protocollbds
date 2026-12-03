export const config = {
  matcher: '/((?!api|_next|favicon.ico).*)',
};

const ALLOWED_COUNTRIES = new Set([
  'FR', // França
  'CA', // Canadá
  'LU', // Luxemburgo
  'BE', // Bélgica
  'CH', // Suíça
  'RE', // Réunion
  'MQ', // Martinica
  // opcionais (outros territórios franceses):
  // 'GP', // Guadalupe
  // 'GF', // Guiana Francesa
  // 'YT', // Mayotte
]);

export default function middleware(request) {
  const country = request.headers.get('x-vercel-ip-country');
  const isTarget = country && ALLOWED_COUNTRIES.has(country);

  if (!isTarget) {
    return new Response(null, { status: 404 });
  }
}
