import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = { title: "TaskFlow · 3D To-Do List" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="scene" aria-hidden="true">
          <span className="shape s1" />
          <span className="shape s2" />
          <span className="shape s3" />
        </div>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
