const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PULSE = { KeyC: 'cam', KeyE: 'up', KeyQ: 'down', KeyR: 'reset', Escape: 'pause', KeyP: 'pause' };
const PAD = [[3, 'cam'], [5, 'up'], [4, 'down'], [9, 'pause'], [2, 'reset']];

export class Input {
    constructor(wheelEl) {
        Object.assign(this, { keys: new Set(), hold: { thr: 0, brk: 0, hand: 0, back: 0 }, pulse: {}, pad: {}, steer: 0, thr: 0, brk: 0, mx: 0, wheelVal: null, mouseSteer: false, wheelEl });
        addEventListener('keydown', (e) => {
            if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
            if (e.repeat) return;
            this.keys.add(e.code);
            if (PULSE[e.code]) this.pulse[PULSE[e.code]] = 1;
        });
        addEventListener('keyup', (e) => this.keys.delete(e.code));
        addEventListener('blur', () => this.reset());
        addEventListener('mousemove', (e) => { this.mx = (e.clientX / innerWidth - 0.5) * 2; });
        addEventListener('contextmenu', (e) => e.preventDefault());

        // 화면 버튼: 포인터 단위로 처리해 멀티터치 동시 입력을 지원한다
        document.querySelectorAll('[data-k]').forEach((el) => {
            const k = el.dataset.k, held = k in this.hold;
            el.addEventListener('pointerdown', (e) => {
                e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('on');
                if (held) this.hold[k] = 1; else this.pulse[k] = 1;
            });
            const up = () => { el.classList.remove('on'); if (held) this.hold[k] = 0; };
            el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
        });

        // 화면 핸들: 드래그한 각도만큼 조향
        let id = null, a0 = 0, v0 = 0;
        const ang = (e) => { const r = wheelEl.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
        wheelEl.addEventListener('pointerdown', (e) => { e.preventDefault(); id = e.pointerId; wheelEl.setPointerCapture(id); a0 = ang(e); v0 = this.steer; });
        wheelEl.addEventListener('pointermove', (e) => {
            if (e.pointerId !== id) return;
            const d = ang(e) - a0;
            this.wheelVal = clamp(v0 + Math.atan2(Math.sin(d), Math.cos(d)) / 2.2, -1, 1);
        });
        const end = (e) => { if (e.pointerId === id) { id = null; this.wheelVal = null; } };
        wheelEl.addEventListener('pointerup', end); wheelEl.addEventListener('pointercancel', end); wheelEl.addEventListener('lostpointercapture', end);
    }

    // 창 포커스를 잃거나 일시정지할 때 눌린 상태가 남지 않도록 모두 해제한다
    reset() {
        this.keys.clear(); this.pulse = {}; this.wheelVal = null; this.thr = 0; this.brk = 0; this.steer = 0;
        for (const k in this.hold) this.hold[k] = 0;
        document.querySelectorAll('[data-k].on').forEach((el) => el.classList.remove('on'));
    }

    take(n) { const v = this.pulse[n]; this.pulse[n] = 0; return v; }
    get back() { return this.keys.has('KeyB') || this.hold.back; }

    read(dt, sens, kmh = 0) {
        const k = this.keys, kb = (k.has('ArrowRight') || k.has('KeyD') ? 1 : 0) - (k.has('ArrowLeft') || k.has('KeyA') ? 1 : 0);
        const gp = (navigator.getGamepads?.() || []).find((g) => g && g.connected);
        let gs = null, gt = 0, gb = 0, gh = 0;
        if (gp) {
            // 스틱: 데드존 뒤에서 0부터 다시 시작하고(갑자기 튀지 않게), 가운데 근처는 세밀하게 움직이도록 곡선을 준다
            const ax = gp.axes[0] || 0, m = Math.max(0, (Math.abs(ax) - 0.08) / 0.92); gs = Math.sign(ax) * m ** 1.35; gt = gp.buttons[7]?.value || 0; gb = gp.buttons[6]?.value || 0; gh = gp.buttons[0]?.pressed ? 1 : 0;
            PAD.forEach(([i, n]) => { const p = !!gp.buttons[i]?.pressed; if (p && !this.pad[i]) this.pulse[n] = 1; this.pad[i] = p; });
        }
        if (this.wheelVal !== null) this.steer = this.wheelVal;
        else if (gs !== null && !kb) this.steer += clamp(gs - this.steer, -dt * 10, dt * 10);
        else {
            // 키보드: 누르는 동안 핸들이 부드럽게 꺾여 유지되고, 놓으면 중앙으로 천천히 복귀한다
            const fast = clamp(kmh / 200, 0, 1), target = kb || (this.mouseSteer ? clamp(this.mx * 1.6, -1, 1) : 0);
            // 누르면 바로 반응하도록 빠르게 꺾이고(고속에서는 조금 덜), 손을 떼면 빠르게 중앙으로 돌아온다 (반대 방향 전환은 더 빠르게)
            let rate = kb ? (6 - 2.5 * fast) * sens : this.mouseSteer ? 8 : 6 + fast * 2;
            if (kb && this.steer * kb < 0) rate *= 2;
            this.steer += clamp(target - this.steer, -rate * dt, rate * dt);
        }
        const gas = (k.has('ArrowUp') || k.has('KeyW') ? 1 : 0) || this.hold.thr || gt;
        this.thr += clamp(gas - this.thr, -dt * 10, dt * 7);
        const stop = (k.has('ArrowDown') || k.has('KeyS') ? 1 : 0) || this.hold.brk || gb;
        this.brk += clamp(stop - this.brk, -dt * 14, dt * 10); // 브레이크도 순간적으로 꽉 밟히지 않게 짧게 램프
        this.wheelEl.firstElementChild.style.transform = `rotate(${this.steer * 126}deg)`;
        return {
            steer: this.steer, rawSteer: this.steer, thr: this.thr,
            brk: this.brk, hand: k.has('Space') ? 1 : this.hold.hand || gh,
        };
    }
}
