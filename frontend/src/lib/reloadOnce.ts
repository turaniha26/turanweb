// Reloads the page when its code cannot be downloaded: usually the site was updated while the tab was open, and the new version is one reload away. At most once a minute, so a page that is really broken cannot loop.
const KEY = 'reloaded-at';

export function canReload() {
  try {
    return Date.now() - Number(sessionStorage.getItem(KEY)) > 60_000;
  } catch {
    return false; // storage blocked: we could not remember it, so we do not start
  }
}

export function reloadOnce() {
  if (!canReload()) return;
  sessionStorage.setItem(KEY, String(Date.now()));
  window.location.reload();
}
