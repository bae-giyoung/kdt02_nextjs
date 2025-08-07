export default async function AppSSG() {
    const ssgTime = new Date().toLocaleString("ko-KR"); // 한국 시간 형식

    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <h1 className="text-3xl font-extrabold mb-5">
                SSG 예제 : {ssgTime}
            </h1>
            <h2 className="text-xm font-bold">
                빌드 시 HTML 문서로 생성되고 새로고침 변경되지 않습니다.
            </h2>
        </div>
    )
}