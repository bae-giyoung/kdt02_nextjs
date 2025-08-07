export const dynamic = 'force-dynamic'; // SSR

export default async function AppSSR() {
    const ssrTime = new Date().toLocaleString("ko-KR");
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <h1 className="text-3xl font-extrabold mb-5">
                SSR 예제 : {ssrTime}
            </h1>
            <h2 className="text-xm font-bold">
                요청시 서버에서 HTML을 생성하므로 새로고침하면 변경된 내용이 보임
            </h2>
        </div>
    )
}