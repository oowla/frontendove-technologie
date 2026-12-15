const PREFIX = 'nocturne_'

export function load(key, defaultValue) {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key)) ?? defaultValue
  } catch {
    return defaultValue
  }
}

export function save(key, data) {
  localStorage.setItem(PREFIX + key, JSON.stringify(data))
}

export function remove(key) {
  localStorage.removeItem(PREFIX + key)
}
