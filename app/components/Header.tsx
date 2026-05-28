import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg transition-colors ${
      isActive
        ? "bg-amber-600 text-white"
        : "text-stone-600 hover:bg-stone-100"
    }`;

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-amber-600">
            Geezzdil
          </Link>

          <nav className="flex gap-2">
            <NavLink to="/" className={navLinkClass} end>
              Главная
            </NavLink>
            <NavLink to="/menu" className={navLinkClass}>
              Меню
            </NavLink>
            <NavLink to="/cart" className={navLinkClass}>
              Корзина
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              О нас
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}