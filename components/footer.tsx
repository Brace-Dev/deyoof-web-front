import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div className="py-8 bg-(--dark-bg) text-white">
      <div className="flex sm:flex-nowrap flex-wrap gap-4 container">
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6 sm:flex-1">
          <div className="space-y-4">
            <Image
              src="/imgs/logo.svg"
              alt="logo"
              width={500}
              height={500}
              className="w-28"
            />
            <p className="max-w-md">
              لوريم إيبسوم دولور سيت أميت، كونسيكتتور أديبيسكنغ إليت. نونك
              فولتبات ليبرو إت فيلت إنتردوم، أك أليكت أوديو ماتي.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-xl font-bold">الدعم</h2>
            <ul>
              <li>
                <Link href={"/contact-us"}>اتصل بنا</Link>
              </li>
              <li>
                <Link href={"/privacy-policy"}>سياسة الخصوصية</Link>
              </li>
              <li>
                <Link href={"/terms-and-conditions"}>الشروط والأحكام</Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-xl font-bold">روابط سريعة</h2>
            <ul>
              <li>
                <Link href={"/"}>الرئيسية</Link>
              </li>
              <li>
                <Link href={"/hotels"}>الفنادق</Link>
              </li>
              <li>
                <Link href={"/resorts"}>المنتجعات </Link>
              </li>
              <li>
                <Link href={"/apartments"}>شقق سياحية </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4 flex flex-col items-start">
            <h2 className="text-xl font-bold">الهاتف المحمول</h2>
            <div className="border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44">
              <div className="text-sm">
                <p>احصل عليه من</p>
                <p>متجر التطبيقات</p>
              </div>
              <div className="max-w-sm border-s border-s-white/40 ps-4">
                <Image
                  src="/imgs/apple-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6"
                />
              </div>
            </div>
            <div className="border py-2 px-4 rounded-md flex items-center gap-4 justify-between min-w-44">
              <div className="text-sm">
                <p>قم بتنزيله من</p>
                <p>جوجل بلاي</p>
              </div>
              <div className="max-w-sm border-s border-s-white/40 ps-4">
                <Image
                  src="/imgs/play-store.svg"
                  alt="apply"
                  width={100}
                  height={100}
                  className="w-6"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
