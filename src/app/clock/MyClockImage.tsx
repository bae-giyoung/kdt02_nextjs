import Image from "next/image";

function MyClockImage() {
    return (
        <div className="w-full max-h-70svh flex justify-center mb-3.5">
            <Image src={'/img/clock.png'} width={100} height={100} alt="시계" />
        </div>
    )
}

export default MyClockImage;