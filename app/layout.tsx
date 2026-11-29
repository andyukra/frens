import "./globals.css";
import Provider from "./Provider";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
//COMPONENTS
import OneSignalInit from "@/components/OneSignalInit";
import ImageViewer from "@/components/ImageViewer";
import { ToastContainer, Bounce } from "react-toastify";
import TanstackProvider from "./TanstackProvider";
import CommentsSlider from "@/components/CommentsSlider";

const mirageFont = localFont({
  src: [
    {
      path: "./fonts/MirageBold.woff2",
      weight: "600",
      style: "bold",
    },
    {
      path: "./fonts/MirageRegular.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  display: "swap",
});

export const metadata = {
  title: "Frens",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={mirageFont.style}>
        <OneSignalInit />
        <Provider>
          <TanstackProvider>
            <ToastContainer
              position="top-left"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={true}
              closeOnClick={true}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
              transition={Bounce}
            />
            <ImageViewer />
            <CommentsSlider />
            {children}
          </TanstackProvider>
        </Provider>
        <Analytics />
      </body>
    </html>
  );
}
