import './profiles.css'
import UserProfile from "../components/UserProfile"
import AddUserProfile from "../components/AddUserProfile"
import { getUserContext } from '../context/UserContext'
import { useEffect } from 'react'


const Profiles = () => {
    const userContext = getUserContext();

    useEffect(() => {
        userContext.setUser(null)
    }, [])

    const profiles = [
        {
            id: "1",
            name: "Murat",
            imageUrl: "/ProfilePicture.png",
        },
        {
            id: "2",
            name: "Murat",
            imageUrl: "/ProfilePicture (1).png",
        },
        {
            id: "3",
            name: "Murat",
            imageUrl: "/ProfilePicture (2).png",
        },
        {
            id: "4",
            name: "Murat",
            imageUrl: "/ProfilePicture (3).png",
        },
    ]

    return (
        <div className="page__container">
            <div className="profiles__container">
                {profiles.map((up) => <UserProfile key={up.id} id={up.id} imageUrl={up.imageUrl} name={up.name} />)}
                {profiles.length !== 5 &&
                    <AddUserProfile />
                }
            </div>
        </div>
    )
}

export default Profiles