import { Search, User, X } from "lucide-react"
import React, { useState } from "react"
import styled from "styled-components"
import PopupMenu from "./popup-menu"
import { useSelectedTopic } from "../zustand"

const Wrapper = styled.div`
    background-color: black;
    height: 52px;
    width: 100vw;
    display: grid;
    gap: 8px;
    grid-template-columns: 1fr 2fr;
    grid-template-rows: 1fr;
    align-content: center;
    @media (max-width: 640px) {
        grid-template-columns: 1fr;
    }
`
const SearchWrapper = styled.div`
    position: relative;
    display: flex;
    gap: 2px;
    @media (max-width: 640px) {
        display:none;
    }
`
const SearchIcon = styled.div`
    position: absolute;
    left: 32px;
    top: 16px;
    opacity: 0.6;
`
const CancelIcon = styled.div`
    position: absolute;
    right: 4px;
    top: 18px;
    opacity: 0.6;
`
const SearchInput = styled.input`
    all: unset;
    margin: 10px 0px 10px 24px;
    padding: 4px 4px 4px 36px;
    background-color: #3B3B4F;
    width: 100%;
    font-size: 14px;
    color: wheat;
    &:focus{
        border:2px solid dodgerblue;
    }
    &[type="search"]::-webkit-search-cancel-button {
        -webkit-appearance: none;
        appearance: none;
    }
`
const Navigation = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
    justify-content: space-between;
    align-items: center;
`
const Title = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: whitesmoke;
    font-size: 18px;
    cursor: pointer;
`
const Logo = styled.img`
  width: 32px;
  height: 32px;
`
const MenuWrapper = styled.div`
    display: flex;
    justify-content: end;
    align-items: center;
    gap: 8px;
    margin-right: 12px;
    /* height: 100%; */
`
const MenuButton = styled.button`
    all: unset;
    padding: 4px 12px;
    background-color: black;
    border: 2px solid white;
    font-size: 16px;
    color: whitesmoke;
    cursor: pointer;
`
const Avata = styled.div`
    color: whitesmoke;
`
export default function Header(){
    const {setCourse, setModule, setTopic} = useSelectedTopic()
    const [keyword, setKeyword] = useState("")
    const [isActive, setActive] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const {target:{value}} = e;
        setKeyword(value)
        if(value && value.length > 0){
            setActive(true)
        }else{
            setActive(false)
        }
    }
    const onCnacel = () => {
        setKeyword("");
        setActive(false)
    }
    const onClose = () => {
        setTopic(null)
        setModule(null)
        setCourse(null)
    }
    return (
        <Wrapper>
            <SearchWrapper>
                <SearchIcon>
                    <Search size={20} color="white"/>
                </SearchIcon>
                <CancelIcon>
                    <X onClick={onCnacel}
                        size={14} color="white" display={isActive ? "" : "none"}/>
                </CancelIcon>
                <SearchInput onChange={handleChange} value={keyword}
                    type="search" maxLength={512}
                    placeholder="Search 12,300+ news articles, tutorials, and books"/>
                </SearchWrapper>
            <Navigation>
                <Title onClick={onClose}>
                    무료 코드 캠프<Logo src="flame_icon.png" />
                </Title>
                <MenuWrapper>
                    <MenuButton onClick={() => setShowMenu(prev => !prev)}>메뉴</MenuButton>
                    <Avata>
                        <User size={30} />
                    </Avata>
                </MenuWrapper>
            </Navigation>
            {showMenu && <PopupMenu hideMenu={() => setShowMenu(false)}/>}
        </Wrapper>
    )
}