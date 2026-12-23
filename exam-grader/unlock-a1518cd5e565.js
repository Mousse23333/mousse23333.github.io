'use strict';
// The public site serves static ciphertext. Only the browser sees the password,
// the decrypted application and any documents selected inside the workspace.
const release = {"salt":"ot4gtLuIKoNrFZTQN0/7yg==","nonce":"CKVTse5ZLANuGJR+","wrapped":"QePSmUqvr+E9q6HVLEZwISKxkA1GP0GBHUwVwZOuyZ9XZeFh9M3DnvZLArQSNPR/","iv":"2dUtsBdFKJ4xtfHq","files":["a1518cd5e565-0.bin","a1518cd5e565-1.bin","a1518cd5e565-2.bin","a1518cd5e565-3.bin"]};
const form = document.querySelector('#unlock-form');
const input = document.querySelector('#password');
const statusLine = document.querySelector('#status');
const progress = document.querySelector('#progress');
const submit = document.querySelector('#unlock');
const decode = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));

async function openKey(password) {
  const subtle = crypto.subtle;
  const raw = await subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const wrappingKey = await subtle.deriveKey({
    name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: decode(release.salt),
  }, raw, {name:'AES-GCM', length:256}, false, ['unwrapKey']);
  return subtle.unwrapKey('raw', decode(release.wrapped), wrappingKey,
    {name:'AES-GCM',iv:decode(release.nonce)}, 'AES-GCM', false, ['decrypt']);
}

async function unpack(key) {
  let completed = 0;
  progress.max = release.files.length;
  progress.value = 0;
  progress.hidden = false;
  statusLine.textContent = 'Loading the private workspace…';
  const parts = await Promise.all(release.files.map(async name => {
    const response = await fetch('./'+name, {credentials:'omit',mode:'same-origin',redirect:'error'});
    if (!response.ok) throw Error('Download failed');
    const data = await response.arrayBuffer();
    progress.value = ++completed;
    return data;
  }));
  statusLine.textContent = 'Opening the workspace on this device…';
  const payload = await new Blob(parts).arrayBuffer();
  const decrypted = await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(release.iv)}, key, payload);
  const expanded = new Blob([decrypted]).stream().pipeThrough(new DecompressionStream('gzip'));
  const html = await new Response(expanded, {headers:{'Content-Type':'text/html;charset=utf-8'}}).blob();
  const url = URL.createObjectURL(html);
  const frame = document.createElement('iframe');
  frame.title = 'Exam Grader';
  frame.src = url;
  frame.onload = () => URL.revokeObjectURL(url);
  document.body.replaceChildren(frame);
  document.title = 'Exam Grader';
  // Returning via back/forward history should show a fresh password screen.
  addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  addEventListener('pagehide', () => { frame.remove(); }, {once:true});
}

form.addEventListener('submit',async event=>{
  event.preventDefault();
  if (submit.disabled) return;
  if (!crypto.subtle || !window.DecompressionStream) {
    statusLine.textContent = 'Use a recent desktop browser over HTTPS.';
    return;
  }
  input.disabled = submit.disabled = true;
  statusLine.className = '';
  statusLine.textContent = 'Checking the password on this device…';
  const check = openKey(input.value.trim());
  input.value = '';
  let key;
  try {
    key = await check;
    await unpack(key);
  } catch {
    progress.hidden = true;
    statusLine.className = 'error';
    statusLine.textContent = key ? 'Could not load the workspace. Check the connection and reload.' :
      'Could not unlock. Check the password and try again.';
    input.disabled = submit.disabled = false;
    input.focus();
  }
});
