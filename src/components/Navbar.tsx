import './Navbar.css';

const Navbar = () => {
    return (
        <nav className='navbar'>
            <div className='nav__left__container'>
                <div className='nav__logo__container'>
                    <img src="public/NetflixLogoSvg.png" alt="logo_netflix" />
                </div>
                <div className='nav__links__container'>
                    <ul>
                        <li>
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">Home</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="nav__right__container">
                <img src="public/Search.png" alt="search" />
                <p className="current_lang">English</p>
                <img src="public/GiftBox.png" alt="search" />
                <img src="public/NotificationBell.png" alt="search" />
                <div className='profile__dropdown'>
                    <img src="public/ProfileIMG.png" alt="search" />
                    <img src="public/DownArrow.png" alt="search" />
                </div>
            </div>
        </nav>
    )
}

export default Navbar