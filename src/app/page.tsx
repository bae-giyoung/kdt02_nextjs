'use client'
import { useAtom } from "jotai";
import { useState, useEffect } from "react";
import { isLogin } from "@/atoms/IsLoginAtom";
import Login from "@/components/Login";


export default function Home() {
  const [login] = useAtom(isLogin);
  const [id, setId] = useState<string | null>(null);

  useEffect(()=>{
    setId(localStorage.getItem("id"));
  }, [login]);

  return (
    <>
      {login ? id + "님, 로그인되었습니다." : <Login />}
    </>
  );
}