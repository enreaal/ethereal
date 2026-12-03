import qrcode from 'qrcode-generator';

type ARSystem = {
  start(): void;
  stop(): void;
  controller?: unknown;
  _startAR(): Promise<void>;
};
type ARScene = HTMLElement & { systems?: Record<string, ARSystem> };

const scanner = document.querySelector<HTMLDialogElement>('[data-scanner]')!;
const stage = scanner.querySelector<HTMLElement>('[data-stage]')!;
const status = scanner.querySelector<HTMLElement>('[data-status]')!;
const scan = document.querySelector<HTMLButtonElement>('[data-scan]')!;
const print = document.querySelector<HTMLButtonElement>('[data-print]')!;
const qr = document.querySelector<HTMLImageElement>('[data-qr]')!;
const read = scanner.querySelector<HTMLAnchorElement>('[data-read]')!;
const printNote = document.querySelector<HTMLElement>('[data-print-note]')!;

const local = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
try {
  const code = qrcode(0, 'M');
  code.addData(new URL('/ar-cards/', location.origin).href);
  code.make();
  qr.src = code.createDataURL(4, 16);
  qr.hidden = false;
  print.hidden = false;
  printNote.hidden = !local;
  print.addEventListener('click', () => window.print());
} catch {
  printNote.textContent = 'The QR code could not be prepared.';
  printNote.hidden = false;
}

let libraries: Promise<void> | undefined;
let dispose: (() => void) | undefined;
let attempt = 0;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = window.setTimeout(() => {
      script.remove();
      reject(new Error('AR library load timed out'));
    }, 15000);
    script.src = src;
    script.onload = () => { clearTimeout(timer); resolve(); };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error('AR library could not load'));
    };
    document.head.append(script);
  });
}

function loadLibraries() {
  libraries ??= Promise.resolve()
    .then(async () => {
      if (!customElements.get('a-scene')) {
        await loadScript('https://aframe.io/releases/1.5.0/aframe.min.js');
      }
      await loadScript('https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js');
    })
    .catch((error: unknown) => {
      libraries = undefined;
      throw error;
    });
  return libraries;
}

function greetingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#f6f4ee';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = '#7900ff';
  context.lineWidth = 5;
  context.strokeRect(18, 18, 988, 348);
  context.fillStyle = '#5f00cc';
  context.textAlign = 'center';
  context.font = '82px Georgia';
  context.fillText(scanner.dataset.greeting ?? '', 512, 207);
  context.font = '29px Georgia';
  context.fillText('Make a wish.', 512, 274);
  return canvas.toDataURL('image/png');
}

function mountScanner() {
  const container = document.createElement('div');
  container.style.cssText = 'position:absolute;inset:0;overflow:hidden;isolation:isolate';
  const scene = document.createElement('a-scene') as ARScene;
  scene.setAttribute('embedded', '');
  scene.setAttribute('mindar-image', 'imageTargetSrc: /ar-cards/birthday.mind; autoStart: false; uiLoading: no; uiScanning: no; uiError: no');
  scene.setAttribute('vr-mode-ui', 'enabled: false');
  scene.setAttribute('device-orientation-permission-ui', 'enabled: false');
  const camera = document.createElement('a-camera');
  camera.setAttribute('position', '0 0 0');
  camera.setAttribute('look-controls', 'enabled: false');
  const target = document.createElement('a-entity');
  target.setAttribute('mindar-image-target', 'targetIndex: 0');
  const assets = document.createElement('a-assets');
  const image = document.createElement('img');
  image.id = 'birthday-ar-greeting';
  image.src = greetingTexture();
  assets.append(image);
  const overlay = document.createElement('a-image');
  overlay.setAttribute('src', '#birthday-ar-greeting');
  overlay.setAttribute('width', '0.55');
  overlay.setAttribute('height', '0.20625');
  overlay.setAttribute('position', '0 0 0.05');
  target.append(overlay);
  scene.append(assets, camera, target);
  container.append(scene);

  const system = () => scene.systems?.['mindar-image-system'];
  let closed = false;
  const stop = () => {
    const tracks = Array.from(container.querySelectorAll('video'))
      .flatMap((video) => video.srcObject instanceof MediaStream ? video.srcObject.getTracks() : []);
    if (tracks.length) {
      try { system()?.stop(); } catch { /* Release the tracks below if MindAR has not finished starting. */ }
      for (const track of tracks) {
        if (track.readyState !== 'ended') track.stop();
      }
    }
  };
  const fail = () => {
    if (closed) return;
    status.textContent = 'Camera unavailable. Check your browser permissions or read the message below.';
    stop();
  };
  scene.addEventListener('arReady', () => {
    if (closed) queueMicrotask(stop);
    else status.textContent = 'Point your camera at the printed balloon photo.';
  });
  scene.addEventListener('arError', fail);
  target.addEventListener('targetFound', () => {
    if (!closed) status.textContent = 'Card found. Your birthday greeting is on the photo.';
  });
  target.addEventListener('targetLost', () => {
    if (!closed) status.textContent = 'Point your camera at the printed balloon photo.';
  });
  const start = () => {
    if (closed) return;
    try {
      const ar = system()!;
      const stopMindAR = ar.stop.bind(ar);
      const startTracking = ar._startAR.bind(ar);
      let stopped = false;
      // MindAR calls stop again when A-Frame removes the component, even after a camera error.
      ar.stop = () => {
        if (stopped || !ar.controller) return;
        stopped = true;
        stopMindAR();
      };
      ar._startAR = async () => {
        if (closed) stop();
        else await startTracking();
      };
      ar.start();
    } catch {
      fail();
    }
  };
  scene.addEventListener('loaded', start, { once: true });
  stage.append(container);
  return () => {
    closed = true;
    stop();
    container.remove();
  };
}

scan.addEventListener('click', async () => {
  const id = ++attempt;
  status.textContent = 'Starting camera…';
  scanner.showModal();
  if (!isSecureContext || !navigator.mediaDevices?.getUserMedia) {
    status.textContent = 'Camera access needs a supported browser and a secure connection.';
    return;
  }
  try {
    await loadLibraries();
    if (scanner.open && id === attempt) dispose = mountScanner();
  } catch {
    if (scanner.open && id === attempt) {
      status.textContent = 'The scanner could not load. Check your connection or read the message below.';
    }
  }
});

scanner.addEventListener('close', () => {
  attempt++;
  dispose?.();
  dispose = undefined;
});
read.addEventListener('click', () => scanner.close());
scan.hidden = false;
