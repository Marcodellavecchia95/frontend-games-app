import { Link } from "react-router-dom";

export default function Header() {
  return (
  <>
  <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <nav className="navbar bg-body-tertiary">
  <div className="container">
    <Link className="navbar-brand" to="/">
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Video-Game-Controller-Icon-D-Edit.svg/512px-Video-Game-Controller-Icon-D-Edit.svg.png" alt="Bootstrap" width="30" height="24" />
    </Link>
  </div>
</nav>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        
      </ul>
      
    </div>
  </div>
</nav>
    </>
  );
}