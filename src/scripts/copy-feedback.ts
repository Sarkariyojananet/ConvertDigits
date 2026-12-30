let dismissTimer: ReturnType<typeof setTimeout> | undefined;

function showCopyNotice(success: boolean) {
  const toast = document.getElementById('copy-notice');
  const label = document.getElementById('copy-notice-label');
  const live = document.getElementById('copy-notice-live');
  if (!toast || !label || !live) return;
  if (dismissTimer !== undefined) clearTimeout(dismissTimer);
  const message = success ? 'Copied to clipboard!' : 'Could not copy. Please copy manually.';
  toast.dataset.state = success ? 'success' : 'error';
  label.textContent = message;
  toast.hidden = false;
  live.textContent = '';
  requestAnimationFrame(() => { live.textContent = message; });
  dismissTimer = setTimeout(() => { toast.hidden = true; live.textContent = ''; }, 3000);
}

/** Show confirmation only when the clipboard write actually succeeds. */
export async function copyWithFeedback(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    showCopyNotice(false);
    throw error;
  }
  showCopyNotice(true);
}
