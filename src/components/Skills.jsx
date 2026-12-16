function Skills() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-lg border-2 border-slate-200 hover:shadow-xl transition">
      <h2 className="text-2xl font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-2 mb-4">
        Технічні навички
      </h2>
      <ul className="flex flex-col gap-3 text-slate-700">
        <li className="p-3 rounded-lg bg-slate-50 hover:bg-indigo-50 transition">
          <strong className="text-slate-900">Бази даних:</strong> SQL (написання запитів, проєктування та розуміння структури реляційних БД).
        </li>
        <li className="p-3 rounded-lg bg-slate-50 hover:bg-indigo-50 transition">
          <strong className="text-slate-900">Мережеві технології:</strong> архітектура комп'ютерних мереж, модель OSI та стек TCP/IP, базові мережеві протоколи (HTTP/HTTPS, DNS, DHCP, ARP).
        </li>
        <li className="p-3 rounded-lg bg-slate-50 hover:bg-indigo-50 transition">
          <strong className="text-slate-900">Операційні системи та інструменти:</strong> впевнений користувач Linux та Windows, робота з командним рядком (терміналом), базові знання HTML/CSS та Git.
        </li>
      </ul>
    </section>
  );
}

export default Skills;