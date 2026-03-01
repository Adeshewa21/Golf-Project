import "../styles/globals.css";
import GlobalStyle from "../styles/GlobalStyles";
import dynamic from "next/dynamic";
import { ThemeProvider } from "../context/ThemeContext";

const Layout = dynamic(() => import("../components/Layout"));

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}

export default MyApp;
