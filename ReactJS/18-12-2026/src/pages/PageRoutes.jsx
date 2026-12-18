import PageList from "./PageList";
import { BrowserRouter as Router , Routes , Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PageRoutes = () => {
  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<PageList.Home/>}></Route>
          <Route path="/product" element={<PageList.ProductDetails/>}></Route>
          <Route path="/cart" element={<PageList.Cart/>}></Route>
          <Route path="/wishlist" element={<PageList.Wishlist/>}></Route>
          <Route path="/login" element={<PageList.Login/>}></Route>
          <Route path="/register" element={<PageList.Register/>}></Route>
          <Route path="*" element={<PageList.ErrorPage/>}></Route>
        </Routes>
        <Footer/>
      </Router>
    </>
  )
}

export default PageRoutes