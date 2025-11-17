import { memo, type ReactNode } from "react";
import { Link } from "react-router-dom";

interface HeaderProps {
  children?: ReactNode;
}

const HeaderComponent = ({ children }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md p-4 flex justify-between items-center md:relative">
      <Link
        to="/"
        className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors"
      >
        🏥 Weryfikator Interakcji Leków
      </Link>

      <div className="flex items-center gap-4">
        <nav className="hidden sm:block">
          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            Strona główna
          </Link>
        </nav>
        {children}
      </div>
    </header>
  );
};

export const Header = memo(HeaderComponent);
