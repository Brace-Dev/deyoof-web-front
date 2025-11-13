import Image from "next/image";

export default function Banner() {
  return (
    <div className="container md:py-10 sm:py-6 py-4 mx-auto">
      <Image
        src={"/imgs/explore.png"}
        alt=""
        width={1000}
        height={1000}
        className="w-full"
      />
    </div>
  );
}
