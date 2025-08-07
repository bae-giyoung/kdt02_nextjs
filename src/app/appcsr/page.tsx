import MyClockTime from "../clock/MyClockTime"; // Hydration: 하이드레이션, 주입시킨다.

export default async function AppCSR () { // SSG로 생성될 현재 파일에 CSR인 MyClockTime을 하이드레이션
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <h1 className="text-3xl font-extrabold mb-5">
                CSR 예제
            </h1>
            <h2 className="text-xm font-bold">
                클라이언트에서 실행되며 클라이언트의 시간을 가져옴
            </h2>
            <MyClockTime />
        </div>
    )
}