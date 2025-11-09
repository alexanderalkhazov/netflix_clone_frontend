import { getUserContext } from '../context/UserContext'
import './UserProfile.css'

const UserProfile = ({
    imageUrl,
    name, 
    id
}: any) => {
    const userContext = getUserContext()

    const handleProfileClick = () => {
        if (!userContext) return;

        const { user, setUser } = userContext;
        if (!user) {
            setUser({ id, imageUrl, name });
        }
    }

    return (
        <div onClick={handleProfileClick} className="user__profile">
            <img src={imageUrl} alt="profile" />
            <p>{name}</p>
        </div>
    )
}

export default UserProfile