import './styles.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Mamdani Store | Merchandise', description: 'An independent preview storefront for a proposed Mamdani merchandise shop. Demo products, not available for purchase.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }