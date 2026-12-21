// 1. Highlight the current page in the navigation menu.
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('header a').forEach(link => {
    if (link.getAttribute('href') === current) {
        link.setAttribute('aria-current', 'page');
    }
});

// 2. Open and close the enlarged image.
const dialog = document.querySelector('dialog');
document.querySelector('.imageopen')?.addEventListener('click', () => dialog.showModal());
document.querySelector('.close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
});

// 3. Draw the audio waveform while the audio plays.
const audio = document.querySelector('#audio');
const wave = document.querySelector('#wave');
if (audio && wave) {
    let audioContext, analyser, data, frame;
    const canvas = wave.getContext('2d');

    function draw() {
        canvas.fillStyle = '#252525';
        canvas.fillRect(0, 0, 800, 220);
        canvas.strokeStyle = '#ffc77d';
        canvas.lineWidth = 3;
        canvas.beginPath();
        if (analyser) analyser.getByteTimeDomainData(data);
        for (let i = 0; i < 512; i++) {
            const x = i * 800 / 511;
            const y = analyser ? data[i] / 255 * 220 : 110;
            if (i === 0) canvas.moveTo(x, y);
            else canvas.lineTo(x, y);
        }
        canvas.stroke();
        if (!audio.paused) frame = requestAnimationFrame(draw);
    }

    audio.addEventListener('play', async () => {
        if (!audioContext) {
            audioContext = new AudioContext();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 512;
            data = new Uint8Array(512);
            const source = audioContext.createMediaElementSource(audio);
            source.connect(analyser);
            analyser.connect(audioContext.destination);
        }
        await audioContext.resume();
        cancelAnimationFrame(frame);
        draw();
    });
    audio.addEventListener('pause', () => {
        cancelAnimationFrame(frame);
        draw();
    });
    draw();
}

// 4. Interactive 3D cube: rotation, perspective and zoom.
const model = document.querySelector('#model');
if (model) {
    const canvas = model.getContext('2d');
    let rotationX = 0.5;
    let rotationY = 0.6;
    let zoom = 1;
    const vertices = [
        [-1,-1,-1], [1,-1,-1], [1,1,-1], [-1,1,-1],
        [-1,-1,1], [1,-1,1], [1,1,1], [-1,1,1]
    ];
    const faces = [
        [0,1,2,3], [4,5,6,7], [0,1,5,4],
        [2,3,7,6], [1,2,6,5], [0,3,7,4]
    ];
    const colors = ['#7298ce','#b8d7ff','#557aa8','#e0edff','#8ab4e8','#41608b'];

    function render() {
        canvas.fillStyle = '#252525';
        canvas.fillRect(0, 0, 800, 480);
        // Rotate each vertex and project it onto the 2D canvas.
        const points = vertices.map(([x, y, z]) => {
            const rotatedX = x * Math.cos(rotationY) + z * Math.sin(rotationY);
            const depth = -x * Math.sin(rotationY) + z * Math.cos(rotationY);
            const rotatedY = y * Math.cos(rotationX) - depth * Math.sin(rotationX);
            const rotatedZ = y * Math.sin(rotationX) + depth * Math.cos(rotationX);
            const scale = 420 * zoom / (5 + rotatedZ);
            return [400 + rotatedX * scale, 240 + rotatedY * scale, rotatedZ];
        });
        // Draw distant faces first, then nearer faces.
        const sortedFaces = faces.map((face, index) => ({
            face, index,
            depth: face.reduce((sum, j) => sum + points[j][2], 0) / 4
        })).sort((a, b) => b.depth - a.depth);
        sortedFaces.forEach(({face, index}) => {
            canvas.beginPath();
            face.forEach((j, k) => {
                const [x, y] = points[j];
                if (k === 0) canvas.moveTo(x, y);
                else canvas.lineTo(x, y);
            });
            canvas.closePath();
            canvas.fillStyle = colors[index];
            canvas.fill();
            canvas.strokeStyle = '#141414';
            canvas.stroke();
        });
    }

    // Mouse and touch dragging.
    let dragging = false;
    let last;
    model.style.touchAction = 'none';
    model.addEventListener('pointerdown', event => {
        dragging = true;
        last = [event.clientX, event.clientY];
        model.setPointerCapture(event.pointerId);
    });
    model.addEventListener('pointermove', event => {
        if (dragging) {
            rotationY += (event.clientX - last[0]) * 0.01;
            rotationX += (event.clientY - last[1]) * 0.01;
            last = [event.clientX, event.clientY];
            render();
        }
    });
    for (const event of ['pointerup', 'pointercancel']) {
        model.addEventListener(event, () => dragging = false);
    }

    // Rotation and zoom controls.
    function action(name) {
        if (name === 'left') rotationY -= 0.2;
        if (name === 'right') rotationY += 0.2;
        if (name === 'up') rotationX -= 0.2;
        if (name === 'down') rotationX += 0.2;
        if (name === 'in') zoom = Math.min(2, zoom * 1.1);
        if (name === 'out') zoom = Math.max(0.4, zoom / 1.1);
        render();
    }
    model.addEventListener('wheel', event => {
        event.preventDefault();
        action(event.deltaY < 0 ? 'in' : 'out');
    }, {passive: false});
    model.addEventListener('keydown', event => {
        const keys = {
            ArrowLeft: 'left', ArrowRight: 'right',
            ArrowUp: 'up', ArrowDown: 'down', '+': 'in', '-': 'out'
        };
        if (keys[event.key]) {
            event.preventDefault();
            action(keys[event.key]);
        }
    });
    document.querySelectorAll('[data-model]').forEach(button => {
        button.onclick = () => action(button.dataset.model);
    });
    render();
}
