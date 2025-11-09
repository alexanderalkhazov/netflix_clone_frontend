import { useEffect, useState } from 'react';
import { getUserContext } from '../context/UserContext';
import './Navbar.css';

const Navbar = () => {
    const userContext = getUserContext()
    const [isShowingUserNavbar, setIsShowingUserNavbar] = useState(false);

    useEffect(() => {
        if (!userContext.user) {
            setIsShowingUserNavbar(false);
        } else {
            setIsShowingUserNavbar(true);
        }
    }, [userContext.user])

    return (
        <nav className='navbar'>
            <div className='nav__left__container'>
                <div className='nav__logo__container'>
                    <img src="public/NetflixLogoSvg.png" alt="logo_netflix" />
                </div>
                {isShowingUserNavbar &&
                    <div className='nav__links__container'>
                        <ul>
                            <li>
                                <a href="#">Home</a>
                            </li>
                            <li>
                                <a href="#">About</a>
                            </li>
                            <li>
                                <a href="#">FAQ</a>
                            </li>
                            <li>
                                <a href="#">Movies</a>
                            </li>
                            <li>
                                <a href="#">Series</a>
                            </li>
                        </ul>
                    </div>
                }
            </div>
            {isShowingUserNavbar && userContext.user &&
                <div className="nav__right__container">
                    <img src="public/Search.png" alt="search" />
                    <p className="current_lang">English</p>
                    <img src="public/GiftBox.png" alt="search" />
                    <img src="public/NotificationBell.png" alt="search" />
                    <div className='profile__dropdown'>
                        <img src={userContext.user.imageUrl} alt="search" />
                        <img src="public/DownArrow.png" alt="search" />
                    </div>
                </div>
            }
        </nav>
    )
}

export default Navbar