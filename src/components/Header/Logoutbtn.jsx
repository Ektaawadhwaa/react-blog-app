import { useDispatch } from "react-redux";
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function Logoutbtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout()
            .then(() => {
                dispatch(logout())
            })
    }
    return (
        <button
            className="px-4 py-2 text-sm rounded-full border border-hairline text-ink-soft hover:text-danger hover:border-danger/30 transition-colors duration-200"
            onClick={logoutHandler}
        >
            Logout
        </button>
    )
}
export default Logoutbtn
