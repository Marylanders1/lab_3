function Header() {
  return (
    <header className="flex flex-col items-center text-center bg-gradient-to-r from-indigo-700 to-blue-600 text-white p-8 shadow-lg">
      <h1 className="text-5xl font-bold tracking-wide mb-3">Артем</h1>
      <div className="text-lg opacity-90 max-w-2xl">
        Вік: 19 років | Початківець в IT (Системне адміністрування / Мережі / Робота з БД)
      </div>
    </header>
  );
}

export default Header;