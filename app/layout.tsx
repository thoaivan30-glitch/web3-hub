import "../src/styles/globals.css";
import { Web3Provider } from "@/context/Web3Provider";
import { Space_Grotesk } from "next/font/google";
// Import tất cả css vào đây

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={spaceGrotesk.variable}>
      <body>
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}
