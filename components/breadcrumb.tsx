import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

export default function Breadcrumb({
  title,
  links,
}: {
  title: string;
  links: {
    title: string;
    link?: string;
  }[];
}) {
  const t = useTranslations();
  return (
    <div className="space-y-2">
      <h2 className="sm:text-2xl text-lg font-bold">{t(title)}</h2>
      <div className="flex gap-2 text-gray-600">
        {links.map((el, index) =>
          el.link ? (
            <div key={index} className="flex gap-2 flex-wrap">
              <Link href={"/"}>{t(el.title)}</Link>
              {links.length !== index + 1 ? <div>/</div> : ""}
            </div>
          ) : (
            <div key={index}>
              <div>{t(el.title)}</div>
              {links.length != index + 1 ? <div>/</div> : ""}
            </div>
          )
        )}
      </div>
    </div>
  );
}
