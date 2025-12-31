import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from '@/components/Navbar';
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata = {
 
  title: {
    default: "Dr. Swati Hira | Assistant Professor, CSE | IIIT Nagpur",
    template: "%s | Dr. Swati Hira",
  },
  description:
    "Portfolio of Dr. Swati Hira, Assistant Professor in Computer Science & Engineering at IIIT Nagpur. Specializing in Hyperspectral Imaging, Machine Learning, Deep Learning, and Spatial Data Mining. View research publications, funded projects, and academic contributions.",
  keywords: [
    "Dr. Swati Hira",
    "Swati Hira IIITN",
    "Assistant Professor CSE",
    "IIIT Nagpur Faculty",
    "Hyperspectral Imaging Research",
    "Machine Learning Expert",
    "Deep Learning",
    "Spatial Data Mining",
    "Multidimensional Modeling",
    "Computer Science Researcher India",
  ],
  authors: [
    { name: "Dr. Swati Hira", url: "https://www.iiitn.ac.in/faculty/103" },
    { name: "Sambodhi Bhowal", url: "https://www.linkedin.com/in/sambodhi7/" },
  ],
  creator: "Sambodhi Bhowal",
  publisher: "Dr. Swati Hira",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
 
  openGraph: {
    title: "Dr. Swati Hira | Assistant Professor, IIIT Nagpur",
    description:
      "Academic portfolio of Dr. Swati Hira. Explore research in Hyperspectral Imaging, AI, and funded projects at IIIT Nagpur.",
    url: "https://swatihira.com",
    siteName: "Dr. Swati Hira Academic Portfolio",
    images: [
      {
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
  twitter: {
    card: "summary_large_image",
    title: "Dr. Swati Hira | Assistant Professor, IIIT Nagpur",
    description:
      "Research profile: Hyperspectral Imaging, ML, and Data Mining. Assistant Professor at IIIT Nagpur.",
    images: ["/og-image.jpg"], // Same image as OG
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dr. Swati Hira",
  jobTitle: "Assistant Professor",
  gender: "Female",
  image: "https://swatihira.com/profile-photo.jpg", // Replace with actual photo URL
  url: "https://swatihira.com",
  nationality: "Indian",
  affiliation: {
    "@type": "Organization",
    name: "Indian Institute of Information Technology (IIIT) Nagpur",
    url: "https://www.iiitn.ac.in/",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    addressCountry: "India",
  },
  sameAs: [
    "https://www.linkedin.com/in/dr-swati-hira-64872a19/",
    "https://scholar.google.com/citations?user=l-8y7TMAAAAJ&hl=en",
    "https://www.iiitn.ac.in/faculty/103",
  ],
  knowsAbout: [
    "Computer Science",
    "Hyperspectral Imaging",
    "Machine Learning",
    "Deep Learning",
    "Data Mining",
    "Spatial Data Analysis",
  ],
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Information Technology (IIIT) Nagpur",
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body
        className="dark"
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
