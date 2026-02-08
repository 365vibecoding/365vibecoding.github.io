import React, { useState } from "react";
import { Error, Form, FormTitle, FormWrapper, Input, SubmitInput } from "./account-ui";
import { FirebaseError } from "firebase/app";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import styled from "styled-components";
import { X } from "lucide-react";
const InputWrapper = styled.div`
    display: flex;
    align-items: center;
    span{
        margin-left: 8px;
        font-size: 16px;
        color: gray;
    }
`
const TitleWrapper = styled.div`
    width: 80%;
    margin: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .button{
        display: flex;
        align-items: center;
        padding: 4px 8px;
        cursor: pointer;
    }
`
interface LoginProps{
    closeLogin: () => void
}
export default function Login({closeLogin}:LoginProps){
    const [is_loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [newaccount, setNewAccount] = useState(false);
    const [error, setError] = useState("");
    const handleChange = async (event:React.ChangeEvent<HTMLInputElement>) => {
        const {target : {name, value}} = event;
        if(name === 'email'){
            setEmail(value);
        }else if(name === 'password'){
            setPassword(value);
        }else if(name === 'newaccount'){
            setNewAccount(prev => !prev);
        }
    }
    const onSubmit = async (event:React.FormEvent<HTMLFormElement>) => {
        //newaccoutn 상태에 따라 가입 혹은 로그인 처리
        event.preventDefault();
        setLoading(true);
        try{
            const credentials = newaccount ?
                await createUserWithEmailAndPassword(auth, email, password) :
                await signInWithEmailAndPassword(auth, email, password);
            console.log(credentials.user);
            closeLogin();
        }catch(err){
            console.log(err);
            if(err instanceof FirebaseError){
                setError(err.message.slice(10));
            }else{
                setError("the email or password is invalid.")
            }
        }finally{
            setLoading(false);
        }
    }
    return(
        <FormWrapper>
            <TitleWrapper>
            <FormTitle>{ newaccount ? "신규 가입" : "로그인" }</FormTitle>
            <div className="button" onClick={() => closeLogin()}><X size={18} /></div>
            </TitleWrapper>
            <Form onSubmit={onSubmit}>
                <Input name="email" onChange={handleChange} value={email}
                    placeholder="Your email" type="email" required/>
                <Input name="password" onChange={handleChange} value={password}
                    placeholder="Your Password" type="password" required/>
                <SubmitInput is_loading={is_loading} label={ newaccount ? "신규 가입" : "로그인" } />
                <InputWrapper>
                    <Input name="newaccount" type="checkbox" onChange={handleChange} checked={newaccount} />
                    <span>신규 가입자라면 체크하세요!</span>
                </InputWrapper>
            </Form>
            {error !== "" ? <Error>{error}</Error> : null}
        </FormWrapper>
    )
}