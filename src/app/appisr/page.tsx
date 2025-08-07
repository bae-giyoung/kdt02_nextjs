export const revalidate = 10

export default async function AppISR () {
  const isrTime = new Date().toLocaleString("ko-KR");
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <h1 className="text-3xl font-extrabold mb-5">
                ISR 예제 : {isrTime}
            </h1>
            <h2 className="text-xm font-bold">
                빌드시 HTML 문서로 생성되고 주기적으로 백그라운드에서 다시 생성
            </h2>
        </div>
    )
}