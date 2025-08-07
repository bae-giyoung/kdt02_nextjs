// 단축: next-server + Tab

type TdataItem = {
    title: string,
    content: string,
}

const getData = async () => {
    return new Promise<TdataItem>((resolve) => {// 콜백 함수 인자
            setTimeout(() => {
                resolve({
                    title: 'App Route',
                    content: '앱라우트 테스트 중입니다.'
                })
            }, 3000);
        }
    );
}

export default async function App01Page(
  //{searchParams} : {searchParams:{[key:string]:string}}
) {
  //if(searchParams.error == 'true')
  //  throw new Error('서버에서 발생된 에러');

  //if(searchParams.id)console.log(searchParams.id);

  const tdata: TdataItem = await getData();

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold mb-5">
        {tdata.title}
      </h1>
      <h2 className="text-xl font-bold">
        {tdata.content}
      </h2>
    </div>
  );
}