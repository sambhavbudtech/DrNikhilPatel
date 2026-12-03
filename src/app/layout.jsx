import "./globals.css";
import FloatingContactButtons from "@/components/FloatingContactButtons";

export const metadata = {
  title: "Dr. Nikhil Patel | Expert ICU care in Gandhinagar by Dr. Nikhil Patel",
  description: "Gandhinagar&#039;s first superspeciality Critical Care Specialist providing expert ICU care, ECMO management, ventilator support, and emergency critical care.",
  icons: {
    icon: "/favicon.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
        <FloatingContactButtons />
      </body>
    </html>
  );
}
