export function nextOpenProject(current,id,action) {
  if (action === 'preview') return id
  if (action === 'leave') return current === id ? null : current
  if (action === 'toggle') return current === id ? null : id
  return current
}
