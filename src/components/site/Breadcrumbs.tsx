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
      <ol className="flex items-center gap-1.5 text-xs text-[#475569]">
        <li>
          <Link to="/" className="hover:text-[#0c3f50] transition-colors">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight size={13} className="text-[#9e6b55]" />
        </li>
        <li aria-current="page" className="font-semibold text-[#0b1c38]">
          {currentPage}
        </li>
      </ol>
    </nav>
  );
}
