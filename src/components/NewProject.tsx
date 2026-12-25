function NewProject() {
  function onSubmit(evt) {
    evt.preventDefault();
  }
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="border-b border-slate-100 px-6 py-8 sm:px-9 sm:py-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Yangi loyiha
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Loyihangizni yarating
          </h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Boshlash uchun loyiha haqida qisqacha ma’lumot kiriting.
          </p>
        </div>

        <form className="space-y-6 bg-slate-50/70 p-6 sm:p-9">
          <div>
            <label
              htmlFor="project-name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Loyiha nomi
            </label>
            <input
              id="project-name"
              name="projectName"
              type="text"
              placeholder="Masalan, Menedj Link"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="projectDescription"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Loyiha izohi
            </label>
            <input
              id="projectDescription"
              name="description"
              type="text"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="project-status"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Loyiha turi
            </label>
            <select
              id="project-status"
              name="status"
              defaultValue="planned"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="" disabled>
                Loyiha turini tanlang
              </option>
              <option value="planned">Rejalashtirilgan</option>
              <option value="in-progress">Jarayonda</option>
              <option value="compeleted">Bajarilgan</option>
            </select>
          </div>

          <button
            type="submit"
            onClick={(evt) => onSubmit(evt)}
            className="w-full rounded-lg bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
          >
            Loyiha yaratish
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewProject;
