'use client';
import { useState } from "react";
import TailBall from "@/ui/TailBall";
import TailButton from "@/ui/TailButton";

export default function Lotto() {
    const [lottoArr, setLotto] = useState<number[]>([]);
    const handleNum = () => {
        let arr: number[] = []; // 이런 방식도 있음! (number | string)[]

        while(arr.length < 6) {
            const num = Math.floor(Math.random()*45) + 1;
        
            if (arr.includes(num)) continue;
            
            arr.push(num);
        }

        arr.sort((a,b) => a - b);

        const bonusArr: number[] = [];

        while (bonusArr.length < 1) {
            const num = Math.floor(Math.random()*45) + 1;
            
            if (arr.includes(num)) continue;
            
            bonusArr.push(num);
        }

        arr = [...arr, ...bonusArr];
        setLotto(arr);
    }

    return (
        <div className="flex flex-col h-full justify-center items-center">
            <div className="flex justify-center items-center gap-4 w-2xl min-h-30 border-2 p-5 rounded-2xl mb-10">
                {
                    lottoArr.map((item, idx) => <TailBall num={item} isBonus={idx == lottoArr.length-1} key={idx} />)
                }
            </div>
            <TailButton caption="로또번호생성" color="blue" onHandle={handleNum}/>
        </div>
    )
}