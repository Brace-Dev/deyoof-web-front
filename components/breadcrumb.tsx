import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

export default function Breadcrumb({
  title,
  links,
}: {
  title?: string;
  links: {
    title: string;
    link?: string;
  }[];
}) {
  const t = useTranslations();
  return (
    <div className="space-y-2">
      {title && <h2 className="sm:text-2xl text-lg font-bold">{t(title)}</h2>}
      <div className="flex gap-2 flex-wrap text-gray-600">
        {links.map((el, index) => (
          <React.Fragment key={index}>
            {el.link ? (
              <Link href={"/"}>{t(el.title)}</Link>
            ) : (
              <div>{t(el.title)}</div>
            )}
            {index < links.length - 1 && <div>/</div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
