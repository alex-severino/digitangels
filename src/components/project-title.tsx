/**
 * A project title, optionally broken after its first colon so the client sits
 * on one line and the products on the next ("Giclée Club:" / "Vivian AI – …").
 */
export function ProjectTitle({ title, split = false }: { title: string; split?: boolean }) {
  const at = title.indexOf(": ");
  if (!split || at < 0) return <>{title}</>;
  return <>{title.slice(0, at + 1)}<br />{title.slice(at + 2)}</>;
}
