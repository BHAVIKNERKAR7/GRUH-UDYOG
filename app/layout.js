import { AppProvider } from "../context/AppContext";
import "../styles/globals.css";

export const metadata = {
  title: "Homemade Food Market",
  description: "Fresh homemade products by local women — Aachar, Papad, Laddu, Namkeen, Chiwda",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
