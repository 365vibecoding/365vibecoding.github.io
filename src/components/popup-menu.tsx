import { signOut } from "firebase/auth"
import styled from "styled-components"
// import { useNavigate } from "react-router-dom";
import { auth } from "../firebase"
import { useAuthStore, useSelectedTopic } from "../zustand"

const Wrapper = styled.div`
    position: fixed;
    top: 50px;
    right: 0px;
    width: 200px;
    display: flex;
    flex-direction: column;
    gap: 1px;
    background-color: wheat;
    z-index: 999;
`
const MenuGroup = styled.ul`
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    background-color: black;
`
const Menu = styled.li`
    color: whitesmoke;
    font-size: 14px;
    padding: 8px 12px;
    cursor: pointer;
`
interface MenuProps{
    hideMenu: () => void
}
export default function PopupMenu({hideMenu}:MenuProps){
    const {setCourse} = useSelectedTopic()
    const { logout } = useAuthStore()
    const handleLogout = async () => {
        try{
            await signOut(auth)
            // navigate('/');
            hideMenu()
            logout()
            setCourse(null)
        }catch(err){
            console.log(err);
        }
    }
    return(
        <Wrapper>
            <MenuGroup>
                <Menu>후원</Menu>
                <Menu>교육 과정</Menu>
            </MenuGroup>
            <MenuGroup>
                <Menu>후원</Menu>
                <Menu>교육 과정</Menu>
            </MenuGroup>
            <MenuGroup>
                <Menu onClick={handleLogout}>Logout</Menu>
            </MenuGroup>
        </Wrapper>
    )
}