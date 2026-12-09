const secret = document.querySelector('#secret-photo');
const form = secret.querySelector('form');
const passwordField = form.querySelector('input');
const submit = form.querySelector('button');
const status = secret.querySelector('[role="status"]');
const photo = secret.querySelector('img');
let photoUrl;
let attempt = 0;

secret.addEventListener('toggle', () => {
  if (secret.open) return;
  attempt++;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = undefined;
  photo.hidden = true;
  photo.removeAttribute('src');
  form.reset();
  form.hidden = false;
  submit.disabled = false;
  status.textContent = '';
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  const currentAttempt = ++attempt;
  submit.disabled = true;
  status.textContent = 'Unlocking…';
  try {
    const password = new TextEncoder().encode(passwordField.value);
    passwordField.value = '';
    const response = await fetch('media/secret-photo.bin');
    if (!response.ok) throw new Error('Photo unavailable');
    const envelope = new Uint8Array(await response.arrayBuffer());
    const subtle = crypto.subtle;
    const material = await subtle.importKey('raw', password, 'PBKDF2', false, ['deriveKey']);
    const key = await subtle.deriveKey(
      { name: 'PBKDF2', salt: envelope.subarray(0, 16), iterations: 1200000, hash: 'SHA-256' },
      material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
    );
    const bytes = await subtle.decrypt(
      { name: 'AES-GCM', iv: envelope.subarray(16, 28) }, key, envelope.subarray(28)
    );
    if (attempt !== currentAttempt || !secret.open) return;
    photoUrl = URL.createObjectURL(new Blob([bytes], { type: 'image/jpeg' }));
    photo.src = photoUrl;
    photo.hidden = false;
    form.hidden = true;
    status.textContent = 'Photo unlocked.';
  } catch (error) {
    if (attempt !== currentAttempt || !secret.open) return;
    status.textContent = error.name === 'OperationError'
      ? 'Incorrect password. Try again.'
      : 'Could not load the photo. Try again.';
  } finally {
    if (attempt === currentAttempt) submit.disabled = false;
  }
});
