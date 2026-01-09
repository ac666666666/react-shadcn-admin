import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useLocation, Link } from "react-router-dom";
import { UserCircle, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBreadcrumbNameMap } from "@/config/menu";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminHeader() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const breadcrumbMap = useMemo(() => getBreadcrumbNameMap(), []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="flex h-14 items-center gap-4 border-b border-blue-900/30 bg-slate-950/50 px-6 backdrop-blur dark">
      <Breadcrumb className="hidden md:flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/" className="text-blue-300 hover:text-blue-100">{t('common.home')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="text-blue-500/50" />
          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            // 获取 key
            const key = breadcrumbMap[to] || breadcrumbMap[value] || value;
            // 尝试翻译 key，如果 key 不是翻译键（比如是路径片段），t 会返回 key 本身
            // 但我们的 map 里存的已经是 translation key 了（如 menu.dashboard）
            const label = t(key);

            return (
              <div key={to} className="flex items-center gap-2">
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="text-blue-100 font-medium">{label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link to={to} className="text-blue-300 hover:text-blue-100">{label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator className="text-blue-500/50" />}
              </div>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
      <div className="ml-auto flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full text-blue-300 hover:text-blue-100 hover:bg-blue-900/50">
              <Globe className="h-5 w-5" />
              <span className="sr-only">Toggle language</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => changeLanguage("zh")}>
              中文
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => changeLanguage("en")}>
              English
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="rounded-full text-blue-300 hover:text-blue-100 hover:bg-blue-900/50">
          <UserCircle className="h-6 w-6" />
          <span className="sr-only">Toggle user menu</span>
        </Button>
      </div>
    </header>
  );
}
