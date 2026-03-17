import {Link} from "react-router-dom";
import "../css/Navigation.css";



const Navigation = () => {
    return (
        <main id = "Navigation" className="main-nav">
            <nav>
                <ul className="columns">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>
            </nav>
        </main>

    );
};

export default Navigation;