import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
const GLASS = [
    [0.001, 0],
    [0.3, 0],
    [0.38, 0.05],
    [0.415, 0.16],
    [0.42, 0.98],
    [0.37, 1.2],
    [0.2, 1.38],
    [0.128, 1.54],
    [0.12, 2],
    [0.138, 2.08],
    [0.001, 2.08],
];
const LIQUID = [
    [0.001, 0.04],
    [0.26, 0.04],
    [0.34, 0.1],
    [0.37, 0.2],
    [0.375, 0.94],
    [0.31, 1.1],
    [0.14, 1.2],
    [0.001, 1.2],
];
const SHIFT_Y = -1.04;
function makeLathe(points) {
    const geometry = new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), 80);
    geometry.computeVertexNormals();
    geometry.translate(0, SHIFT_Y, 0);
    return geometry;
}
function parseRgb(input) {
    const [r = 120, g = 40, b = 50] = (input.match(/\d+/g) ?? []).map(Number);
    return new THREE.Color(r / 255, g / 255, b / 255);
}
function useLabel(name, vintage, fontReady) {
    const texture = useMemo(() => {
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 320;
        const ctx = canvas.getContext("2d");
        if (!ctx)
            return new THREE.CanvasTexture(canvas);
        ctx.fillStyle = "#f6f0e4";
        ctx.fillRect(0, 0, 512, 320);
        ctx.strokeStyle = "#6b1f33";
        ctx.lineWidth = 6;
        ctx.strokeRect(22, 22, 468, 276);
        ctx.strokeStyle = "#c6a15b";
        ctx.lineWidth = 2;
        ctx.strokeRect(34, 34, 444, 252);
        ctx.fillStyle = "#6b1f33";
        ctx.textAlign = "center";
        ctx.font = "italic 54px Newsreader, Georgia, serif";
        ctx.fillText("Hollinmere", 256, 128);
        ctx.fillStyle = "#22161a";
        ctx.font = "500 28px 'Schibsted Grotesk', sans-serif";
        ctx.fillText(name, 256, 184);
        ctx.fillStyle = "#5f5458";
        ctx.font = "400 22px 'Schibsted Grotesk', sans-serif";
        ctx.fillText(vintage, 256, 226);
        const map = new THREE.CanvasTexture(canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        map.needsUpdate = true;
        return map;
    }, [name, vintage, fontReady]);
    useEffect(() => () => texture.dispose(), [texture]);
    return texture;
}
function BottleModel({ color, name, vintage, fontReady }) {
    const glass = useMemo(() => makeLathe(GLASS), []);
    const liquid = useMemo(() => makeLathe(LIQUID), []);
    const label = useLabel(name, vintage, fontReady);
    const liquidColor = useMemo(() => parseRgb(color), [color]);
    useEffect(() => () => {
        glass.dispose();
        liquid.dispose();
    }, [glass, liquid]);
    return (_jsxs("group", { children: [_jsx("mesh", { geometry: liquid, renderOrder: 1, children: _jsx("meshStandardMaterial", { color: liquidColor, roughness: 0.22, metalness: 0.04 }) }), _jsx("mesh", { geometry: glass, castShadow: true, renderOrder: 2, children: _jsx("meshPhysicalMaterial", { color: "#f4f1ea", roughness: 0.05, metalness: 0, transmission: 0.86, thickness: 1.15, ior: 1.45, clearcoat: 1, clearcoatRoughness: 0.06, attenuationColor: "#f7f3ea", attenuationDistance: 1.6, envMapIntensity: 1.35 }) }), _jsxs("mesh", { position: [0, -0.42, 0], renderOrder: 3, children: [_jsx("cylinderGeometry", { args: [0.422, 0.422, 0.42, 64, 1, true, -0.62, 1.24] }), _jsx("meshStandardMaterial", { map: label, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide })] }), _jsxs("mesh", { position: [0, 0.86, 0], children: [_jsx("cylinderGeometry", { args: [0.132, 0.138, 0.36, 48] }), _jsx("meshStandardMaterial", { color: "#6b1f33", metalness: 0.78, roughness: 0.24 })] }), _jsxs("mesh", { position: [0, 0.67, 0], children: [_jsx("cylinderGeometry", { args: [0.142, 0.142, 0.03, 48] }), _jsx("meshStandardMaterial", { color: "#c6a15b", metalness: 0.92, roughness: 0.18 })] }), _jsxs("mesh", { position: [0, 1.045, 0], rotation: [-Math.PI / 2, 0, 0], children: [_jsx("circleGeometry", { args: [0.132, 40] }), _jsx("meshStandardMaterial", { color: "#4e1526", metalness: 0.7, roughness: 0.3 })] })] }));
}
function Turntable({ children, reduced, }) {
    const group = useRef(null);
    const drag = useRef(false);
    const lastX = useRef(0);
    useFrame((_, delta) => {
        if (!reduced && group.current && !drag.current) {
            group.current.rotation.y += delta * 0.28;
        }
    });
    const onDown = (event) => {
        event.stopPropagation();
        drag.current = true;
        lastX.current = event.clientX;
    };
    return (_jsx("group", { ref: group, onPointerDown: onDown, onPointerUp: () => {
            drag.current = false;
        }, onPointerLeave: () => {
            drag.current = false;
        }, onPointerMove: (event) => {
            if (!drag.current || !group.current)
                return;
            group.current.rotation.y += (event.clientX - lastX.current) * 0.012;
            lastX.current = event.clientX;
        }, children: children }));
}
function Scene({ color, name, vintage, reduced, fontReady }) {
    return (_jsxs(_Fragment, { children: [_jsx("ambientLight", { intensity: 0.45 }), _jsx("spotLight", { position: [3.2, 5.2, 3.4], intensity: 42, angle: 0.48, penumbra: 0.9, color: "#fff4e6" }), _jsx("spotLight", { position: [-3.4, 2.2, 1.5], intensity: 16, angle: 0.6, penumbra: 1, color: "#d5e2f5" }), _jsx("directionalLight", { position: [0, 2.4, -4], intensity: 1.4, color: "#ffe7c4" }), _jsx(Suspense, { fallback: null, children: _jsx(Environment, { preset: "studio", environmentIntensity: 0.85 }) }), _jsx(Turntable, { reduced: reduced, children: _jsx(BottleModel, { color: color, name: name, vintage: vintage, fontReady: fontReady }) }), _jsx(ContactShadows, { position: [0, -1.12, 0], opacity: 0.42, scale: 5.5, blur: 2.4, far: 1.8 })] }));
}
class BottleBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    render() {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}
function BottleFallback({ color, name }) {
    return (_jsx("div", { className: "grid h-full place-items-center", children: _jsxs("div", { className: "text-center", children: [_jsx("span", { className: "mx-auto block h-44 w-14 rounded-t-md rounded-b-full border border-foreground/15", style: { background: color } }), _jsx("span", { className: "mt-3 block text-sm text-muted-foreground", children: name })] }) }));
}
export default function WineBottle({ color, name, vintage, className }) {
    const wrap = useRef(null);
    const [visible, setVisible] = useState(true);
    const [reduced, setReduced] = useState(false);
    const [fontReady, setFontReady] = useState(false);
    useEffect(() => {
        const node = wrap.current;
        if (!node)
            return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true), { rootMargin: "240px" });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);
    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const apply = () => setReduced(media.matches);
        apply();
        media.addEventListener("change", apply);
        return () => media.removeEventListener("change", apply);
    }, []);
    useEffect(() => {
        let active = true;
        document.fonts
            .load("italic 54px Newsreader")
            .then(() => {
            if (active)
                setFontReady(true);
        })
            .catch(() => {
            if (active)
                setFontReady(true);
        });
        return () => {
            active = false;
        };
    }, []);
    return (_jsx("div", { ref: wrap, className: className ?? "h-full w-full", children: _jsx(BottleBoundary, { fallback: _jsx(BottleFallback, { color: color, name: name }), children: _jsx(Canvas, { "aria-label": `3D bottle of ${name} ${vintage}. Drag to turn it.`, camera: { position: [0.42, 0.22, 4.55], fov: 30 }, dpr: [1, 1.6], frameloop: visible ? "always" : "demand", gl: { alpha: true, antialias: true, powerPreference: "high-performance" }, onCreated: ({ camera, gl }) => {
                    camera.lookAt(0, 0.02, 0);
                    gl.setClearColor(0x000000, 0);
                }, style: { width: "100%", height: "100%", cursor: "grab" }, children: _jsx(Scene, { color: color, name: name, vintage: vintage, reduced: reduced, fontReady: fontReady }) }) }) }));
}
