import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main className="main-content">{children}</main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}
