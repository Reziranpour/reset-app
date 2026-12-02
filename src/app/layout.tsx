import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'RESET — One day at a time',description:'A gentle, private companion for making a change.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" dir="ltr"><body>{children}</body></html>}