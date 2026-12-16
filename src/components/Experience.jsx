function Experience() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-lg border-2 border-slate-200 hover:shadow-xl transition">
      <h2 className="text-2xl font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-2 mb-4">
        Досвід роботи
      </h2>

      <div className="mb-6 pl-4 border-l-4 border-indigo-500">
        <div className="flex flex-col md:flex-row md:items-baseline md:gap-3">
          <span className="text-lg font-bold text-slate-900">Оператор</span>
          <span className="text-sm text-slate-500">близько 1 року (теперішній час)</span>
        </div>
        <ul className="list-disc list-inside mt-2 flex flex-col gap-1 text-slate-700 marker:text-indigo-500">
          <li>Оперативна обробка великих обсягів даних та робота в спеціалізованому ПЗ.</li>
          <li>Висока швидкість друку, уважність до деталей та робота без помилок у стислі терміни.</li>
          <li>Ефективна комунікація та вирішення нестандартних робочих ситуацій.</li>
        </ul>
      </div>

      <div className="pl-4 border-l-4 border-indigo-500">
        <div className="flex flex-col md:flex-row md:items-baseline md:gap-3">
          <span className="text-lg font-bold text-slate-900">Кухар</span>
          <span className="text-sm text-slate-500">6 місяців</span>
        </div>
        <ul className="list-disc list-inside mt-2 flex flex-col gap-1 text-slate-700 marker:text-indigo-500">
          <li>Робота в умовах високої інтенсивності та багатозадачності.</li>
          <li>Дотримання суворих стандартів якості, тайм-менеджмент та злагоджена командна робота.</li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;