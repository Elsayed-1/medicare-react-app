import { createContext, useContext, useState } from "react";


const Authcontext=createContext();

export function Authprovider({children}){

const [user,setUser]=useState(()=>{
    const saveduser=localStorage.getItem("midicare_user")
    if(!saveduser) return null
    const {password, ...safeuser}=JSON.parse(saveduser) // تنظيف أي باسورد متخزن من قبل
    localStorage.setItem("midicare_user", JSON.stringify(safeuser))
    return safeuser
})

const login =(userdata)=>{

    setUser(userdata)
    localStorage.setItem("midicare_user", JSON.stringify(userdata))
}


const logout =()=>{
    setUser(null)
    localStorage.removeItem("midicare_user")
}

return(

<Authcontext.Provider value={{user,login,logout,setUser,islogged:!!user}}>
    {children}
</Authcontext.Provider>


)
 }


 export function useAuth(){
    return useContext(Authcontext)
 }
