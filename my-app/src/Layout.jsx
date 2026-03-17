import {Outlet} from 'react-router-dom';
import Header from "./componets/Header";
import Footer from "./componets/Footer"
import "./index.css";

const Layout = () => {
    return (
        <div id="content">
            <Header />
            <Outlet />
            <Footer />
        </div>


    )
};

export default Layout;