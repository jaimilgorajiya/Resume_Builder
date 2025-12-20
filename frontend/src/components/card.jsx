import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/userContext.jsx"
import { cardStyles } from "../assets/dummystyle.js"
import Swal from 'sweetalert2'

export const ProfileInfoCard = () => {
    const navigate = useNavigate()
    const {user , clearUser} = useContext(UserContext)

    const handleLogout = async () => {
        // ✅ Beautiful SweetAlert2 confirmation dialog
        const result = await Swal.fire({
            title: 'Logout Confirmation',
            text: 'Are you sure you want to logout?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#8b5cf6',
            cancelButtonColor: '#64748b',
            confirmButtonText: 'Yes, logout',
            cancelButtonText: 'Cancel',
            reverseButtons: true,
            customClass: {
                popup: 'rounded-2xl',
                confirmButton: 'rounded-xl px-6 py-2.5',
                cancelButton: 'rounded-xl px-6 py-2.5'
            }
        });

        if (result.isConfirmed) {
            localStorage.clear();
            clearUser();
            navigate('/');
            
            // ✅ Success message
            Swal.fire({
                title: 'Logged Out!',
                text: 'You have been successfully logged out.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                customClass: {
                    popup: 'rounded-2xl'
                }
            });
        }
    }

    return (
        user && (
            <div className={cardStyles.profileCard}>
                <div className={cardStyles.profileInitialsContainer}>
                    <span className={cardStyles.profileInitialsText}> 
                        {user.name ? user.name.charAt(0).toUpperCase() : ""}
                    </span>
                </div>
                <div className={cardStyles.profileName}>
                    {user.name ||  ""}
                </div>
                <button className={cardStyles.logoutButton} onClick={handleLogout}>
                    Logout
                </button>
            </div>
        )
    )
}