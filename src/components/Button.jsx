export default function Button({ children, ...props }) {
  return (
    <button
      type="button"
      className="rounded-md border border-rule bg-surface px-3 py-2 text-sm font-semibold text-ink hover:bg-soft"
      {...props}
    >{children}</button>
  )
}
