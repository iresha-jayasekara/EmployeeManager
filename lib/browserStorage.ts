// Small JSON wrapper around localStorage. Storage can be full, blocked or edited by hand,
// so failures are ignored and the app carries on without the saved value.
const PREFIX = 'employee-manager:'

export function saveToBrowser(key: string, value: unknown) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {}
}

export function loadFromBrowser(key: string): unknown {
  try {
    return JSON.parse(window.localStorage.getItem(PREFIX + key) ?? 'null')
  } catch {
    return null
  }
}
