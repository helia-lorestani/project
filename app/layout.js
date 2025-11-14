import "./globals.css";
import { ReduxProvider } from "../components/ReduxProvider";
import ClientNavbar from "../components/ClientNavbar";

export const metadata = {
  title: "APS Fullstack Store",
  description: "An online store built with Next.js and Redux.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa">
      <body className="bg-dark-bg text-gray-100">
        <ReduxProvider>
          <ClientNavbar />
          <main className="pt-20 min-h-screen">{children}</main>
          <footer className="py-6 text-center text-gray-500 text-sm border-t border-gray-800">
            Copyright © {new Date().getFullYear()}. All rights reserved.
          </footer>
        </ReduxProvider>
      </body>
    </html>
  );
}
