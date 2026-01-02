export default function SkeletonRow() {
  return (
    <tbody className="animate-pulse">
      {Array.from({ length: 8 }).map((_, i) => (
        <tr key={i} className="border-b border-zinc-800">
          <td className="px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-zinc-700" />
              <div className="space-y-2">
                <div className="h-3 w-20 bg-zinc-700 rounded" />
                <div className="h-2 w-10 bg-zinc-800 rounded" />
              </div>
            </div>
          </td>
          <td className="px-4 py-4 text-right">
            <div className="h-3 w-16 bg-zinc-700 rounded ml-auto" />
          </td>
          <td className="px-4 py-4 text-right">
            <div className="h-3 w-14 bg-zinc-700 rounded ml-auto" />
          </td>
          <td className="px-4 py-4 text-right">
            <div className="h-3 w-20 bg-zinc-700 rounded ml-auto" />
          </td>
        </tr>
      ))}
    </tbody>
  );
}
