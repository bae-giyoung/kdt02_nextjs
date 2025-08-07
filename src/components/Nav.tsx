'use client'
import { useAtom } from 'jotai'
import { isLogin } from '@/atoms/IsLoginAtom'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Nav() {
    const [login, setLogin] = useAtom(isLogin);
    const router = useRouter();

    const handleLogout = () => {
        setLogin(false);
        localStorage.removeItem("id");
        router.push('/');
    }

    return (
        <header className='w-full min-h-20 flex justify-between items-center
                            bg-amber-50 px-10'>
            <div className='relative flex gap-2 w-10 h-10'>
                <Image src={'/img/react.svg'} fill alt="react logo" />
            </div>
            <div className='text-2xl font-bold text-green-800'>
                <ul className='flex justify-center gap-2'>
                    <li><Link href='/' className='block px-2 hover:bg-green-800 rounded-xl hover:text-white'>홈으로</Link></li>
                    {login && <li><Link href='/subway' className='block px-2 hover:bg-green-800 rounded-xl hover:text-white'>지하철 대기 정보</Link></li>}
                </ul>
            </div>
            
            <div className="mr-10 text-xl font-bold p-2 border border-green-700 text-green rounded-xl">
                <Link href='/' className='block w-full w-hull cursor-pointer hover:bg-green-800 rounded-xl hover:text-white'>
                    {login ? <span onClick={handleLogout}>로그아웃</span> : '로그인'}
                </Link>
            </div>
            
        </header>
    )
}