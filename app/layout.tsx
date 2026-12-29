import type { Metadata } from 'next';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import './globals.css';
const display = Barlow_Condensed({subsets:['latin'],weight:['600','700'],variable:'--font-display'});
const body = DM_Sans({subsets:['latin'],variable:'--font-body'});
export const metadata: Metadata = {title:'SunSavers Energy | A brighter way to power your world',description:'Explore solar energy with SunSavers Energy. Visit Unit 9, Kopano Corner, Mogoditshane, Botswana.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body className={`${display.variable} ${body.variable}`}>{children}</body></html>}
