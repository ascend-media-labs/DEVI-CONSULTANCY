import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

interface BreadcrumbsProps {
  currentPage: string;
}

export function Breadcrumbs({ currentPage }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto w-full max-w-[1280px] xl:max-w-[1400px] 2xl:max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12 pt-3 pb-1"
    >
      <ol className="flex items-center gap-1.5 text-xs text-[#cfe8e5]/75">
        <li>
          <Link to="/" className="hover:text-[#ecd0c3] transition-colors">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight size={13} className="text-[#cf9f8a]" />
        </li>
        <li aria-current="page" className="font-semibold text-[#ecd0c3]">
          {currentPage}
        </li>
      </ol>
    </nav>
  );
}
