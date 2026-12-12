/**
 * Run a state restore one tick after the effect commits.
 *
 * Some providers read `localStorage` on mount. Setting state directly in the
 * effect body triggers a cascading render, so the restore waits for the next
 * task instead. Returns the cleanup for the effect.
 */
export function afterEffect(task: () => void): () => void {
  const id = setTimeout(task, 0);
  return () => clearTimeout(id);
}
