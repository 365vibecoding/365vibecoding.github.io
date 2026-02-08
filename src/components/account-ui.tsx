import styled from "styled-components";

export const FormWrapper = styled.div`
    width: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 1px solid gray;
`;
export const FormTitle = styled.h1`
    margin-top: 10px;
    font-size: 20px;
    font-weight: 800;
`;
export const Form = styled.form`
    margin-top: 12px;
    width: 80%;
    display: flex;
    flex-direction: column;
    gap: 4px;
`;
export const Input = styled.input`
    height: 40px;
    /* border-radius: 24px; */
    padding: 4px 16px;
    font-size: 16px;
    font-weight: 600;
    color: darkblue;
    &[type="submit"]{
        background-color: slategrey;
        color: linen;
        cursor: pointer;
        &:hover{
            opacity: 0.8;
        }
    }
`;
export const Error = styled.span`
    width: 100%;
    display: flex;
    justify-content: center;
    margin-bottom: 8px;
    font-size: 14px;
    color: darkred;
    font-weight: 600;
`;
export const Switch = styled.span`
    width: 76%;
    margin-top: 8px;
    font-size: 16px;
    color: darkgray;
    font-weight: 360;
    text-align: center;
`;


interface SubmitProps{
    label:string
    is_loading:boolean
}
export function SubmitInput({label, is_loading}:SubmitProps){
    return(
        <Input type="submit" value={is_loading ? "Loading..." : label}/>
    )
}