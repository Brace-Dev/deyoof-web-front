import Image from "next/image";

export default function Sponsers() {
  return (
    <div className="container py-8 mx-auto flex gap-4 items-center justify-between">
      <Image src={"/imgs/sponser-1.svg"} alt="" width={1000} height={1000} className="h-8" />
      <Image src={"/imgs/sponser-2.svg"} alt="" width={1000} height={1000} className="h-8" />
      <Image src={"/imgs/sponser-3.svg"} alt="" width={1000} height={1000} className="h-8" />
      <Image src={"/imgs/sponser-4.svg"} alt="" width={1000} height={1000} className="h-8" />
      <Image src={"/imgs/sponser-5.svg"} alt="" width={1000} height={1000} className="h-8" />
    </div>
  );
}
