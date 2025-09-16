
import Header from "./_components/Header";

import "@/app/_styles/globals.css";

import { Josefin_Sans } from "next/font/google";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s the Wild Oasis",
    default: " Welcome / The Wild Oasis",
  },
  description: "Beautiful luxurious cabins",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col relative`}
      >
        <div className=" px-8 py-12 grid ">
          <Header />
          <main className="max-w-7xl mt-5 mx-auto w-full">{children}</main>
        </div>
      </body>
    </html>
  );
}
