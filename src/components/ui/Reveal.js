import { jsx as _jsx } from "react/jsx-runtime";
import { motion, useReducedMotion } from "framer-motion";
export function Reveal({ children, className, delay = 0 }) {
    const reduce = useReducedMotion();
    if (reduce) {
        return _jsx("div", { className: className, children: children });
    }
    return (_jsx(motion.div, { className: className, initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }, children: children }));
}
