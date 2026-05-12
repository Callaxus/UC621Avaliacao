import { Link } from "react-router-dom";

function Navbar(){

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">
            <a className="navbar-brand js-scroll-trigger" href="#page-top">
                <span className="d-block d-lg-none">Clarence Taylor</span>
                <span className="d-none d-lg-block"><img className="img-fluid img-profile rounded-circle mx-auto mb-2" src="src/assets/img/profile.jpg" alt="..." /></span>
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
            <div className="collapse navbar-collapse" id="navbarResponsive">
                <ul className="navbar-nav">
                    <li className="nav-item"> <Link className="nav-link" to="/" >About</Link></li>
                    <li className="nav-item"> <Link className="nav-link" to="/experience" >Experience</Link></li>
                    <li className="nav-item"> <Link className="nav-link" to="/education" >Education</Link></li>
                    <li className="nav-item"> <Link className="nav-link" to="/skills" >Skills</Link></li>
                    <li className="nav-item"> <Link className="nav-link" to="/interests" >Interests</Link></li>
                    <li className="nav-item"> <Link className="nav-link" to="/awards" >Awards</Link></li>
                </ul>
            </div>
        </nav>
    )

}

export default Navbar





