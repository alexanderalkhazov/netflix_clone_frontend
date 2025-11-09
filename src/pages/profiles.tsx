import './profiles.css'
import UserProfile from "../components/UserProfile"
import AddUserProfile from "../components/AddUserProfile"
import { getUserContext } from '../context/UserContext'
import { useEffect, useState } from 'react'
import axios from 'axios'


const Profiles = () => {
    const userContext = getUserContext();
    const [profiles, setProfiles] = useState<any[]>([]);

    useEffect(() => {
        userContext.setUser(null);

        const fetchUsers = async () => {
            try {
                const url = "http://localhost:3000/profiles";
                const response = await axios.get(url);
                if (response.statusText === "OK") {
                    setProfiles(response.data.data);
                }
            } catch (err) {
                console.error(err);
            }
        }

        fetchUsers()
    }, [])

    return (
        <div className="page__container">
            <div className="profiles__container">
                {profiles && profiles.map((up) => <UserProfile key={up.id} id={up.id} imageUrl={up.imageUrl} name={up.name} />)}
                {profiles.length !== 5 &&
                    <AddUserProfile />
                }
            </div>
        </div>
    )
}

export default Profiles