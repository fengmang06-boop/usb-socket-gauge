# USB extension socket gauge

A printable 1 mm grid and adjustable fit calculator for people mounting a USB Type A extension socket. The plastic housing is the part to measure. The metal connector alone tells you very little about whether a desk mount will fit.

[Open the measuring card](https://plinthwire.comet-mink-8698.chatgpt.site/gauge.html?utm_source=github) · [Download the offline version](https://github.com/fengmang06-boop/usb-socket-gauge/archive/refs/heads/main.zip)

## Use it at the bench

1. Extract the ZIP and open `gauge.html` locally. No dependencies or account needed.
2. Print at 100%. Check the reference line with a physical ruler. If it isn't 50 mm, correct the scaling or use calipers.
3. Align the plastic body with the origin. Measure width and thickness across the flat faces. Measure the straight length from the socket lip to the start of the flexible tail. For a tapered shell, check the widest point as well as the proposed grip area.
4. Change the minimum and maximum in each row to your mount's limits. Measurements stay on your device. The tool reports which dimensions fall outside the envelope and by how much.

For a VR receiver such as the Steam Frame wireless adapter, try the existing cable and receiver in the intended location first. Leave slack, avoid tight cable bends and support the socket when plugging in. The gauge makes no electrical or wireless performance predictions.

## Reproducible checks

With the supplied limits, 19 × 12 × 32 mm passes the dimensional check. A 23 × 12 × 32 mm body exceeds the width limit by 1 mm. The tool rejects inverted limits. Run `node test.cjs` with Node 20 or newer to test the bundled calculator.

## Help improve the gauge

For a missing dimension or a housing that fits on paper but fails in a mount, [open an issue](https://github.com/fengmang06-boop/usb-socket-gauge/issues/new). Include the socket width, depth, rigid length, flexible tail length and mounting problem. No personal information needed.

## Why these starting limits?

We built this tool while designing [Plinthwire P1](https://plinthwire.comet-mink-8698.chatgpt.site/?utm_source=github&utm_medium=community&utm_campaign=socket_gauge#price), a proposed passive stand that holds a cable you already own. The starting limits are design assumptions, not a USB standard. No samples have been made. If you use a receiver on an extension, [tell us whether $19 plus shipping would make sense](https://plinthwire.comet-mink-8698.chatgpt.site/?utm_source=github&utm_medium=community&utm_campaign=socket_gauge#price). The project page takes feedback only. No checkout or preorders.

## AI disclosure

Codex generated the calculator, measuring card, documentation and automated tests. The tests cover the calculator logic. No physical Steam Frame compatibility or print accuracy test has been performed.
