import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";


interface BreadcrumbProps {
  title?: string;
  links: {
    title: string;
    noTranslation?: boolean;
    link?: string;
  }[];
}
export default function Breadcrumb({
  title,
  links,
}: BreadcrumbProps) {
  const t = useTranslations();
  return (
    <div className="space-y-2">
      {title && <h2 className="sm:text-2xl text-lg font-bold">{t(title)}</h2>}
      <div className="flex gap-2 flex-wrap text-gray-600">
        {links.map((el, index) => (
          <React.Fragment key={index}>
            {el.link ? (
              el.noTranslation ? (
                <Link href={el.link}>{el.title}</Link>
              ) : (
                <Link href={el.link}>{t(el.title)}</Link>
              )
            ) : el.noTranslation ? (
              <div>{el.title}</div>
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
