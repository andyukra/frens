import "./globals.css";
import Provider from "./Provider";
import { Quicksand } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
//COMPONENTS
import OneSignalInit from "@/components/OneSignalInit";
import ImageViewer from "@/components/ImageViewer";
import { ToastContainer, Bounce } from "react-toastify";
import TanstackProvider from "./TanstackProvider";
import CommentsSlider from "@/components/CommentsSlider";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["300", "600"] });

export const metadata = {
  title: "Frens",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={quicksand.style}>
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
