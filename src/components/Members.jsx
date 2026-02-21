export default function Members() {
  return (
    <section className="rounded-xl bg-white p-5 ring-1 ring-zinc-200">
      <h2 className="mb-4 text-lg font-semibold">รายชื่อสมาชิก</h2>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 text-left">รหัส</th>
            <th className="py-2 text-left">ชื่อ</th>
            <th className="py-2 text-left">ชมรม</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={3} className="py-4 text-center text-zinc-500">
              ยังไม่มีข้อมูล
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}