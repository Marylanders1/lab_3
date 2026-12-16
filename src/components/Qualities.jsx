function Qualities() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-lg border-2 border-slate-200 hover:shadow-xl transition">
      <h2 className="text-2xl font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-2 mb-4">
        Особисті якості
      </h2>
      <ul className="list-disc list-inside flex flex-col gap-2 text-slate-700 marker:text-indigo-500">
        <li>Швидка адаптація до нових інструментів та робочих процесів.</li>
        <li>Аналітичний склад розуму та вміння самостійно знаходити рішення технічних завдань.</li>
        <li>Дисциплінованість і орієнтація на результат.</li>
      </ul>
    </section>
  );
}

export default Qualities;