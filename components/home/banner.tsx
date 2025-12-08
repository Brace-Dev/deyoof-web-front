import Image from "next/image";

export default function Banner() {
  return (
    <div className="container md:py-10 sm:py-6 py-4 mx-auto sm:px-0 px-4">
      <Image
        src={"/imgs/explore.png"}
        alt=""
        width={800}
        height={800}
        className="w-full"
      />
    </div>
  );
}
