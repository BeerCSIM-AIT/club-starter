export default function Register() {
  return (
    <section className="rounded-xl bg-white p-5 ring-1 ring-zinc-200">
      <h2 className="mb-4 text-lg font-semibold">สมัครเข้าชมรม</h2>

      <form className="space-y-4">
        <select className="w-full rounded-lg border px-3 py-2">
          <option>-- เลือกชมรม --</option>
        </select>

        <input
          className="w-full rounded-lg border px-3 py-2"
          placeholder="รหัสนักศึกษา"
        />

        <input
          className="w-full rounded-lg border px-3 py-2"
          placeholder="ชื่อ-สกุล"
        />

        <button
          type="button"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white"
        >
          สมัคร
        </button>
      </form>
    </section>
  );
}