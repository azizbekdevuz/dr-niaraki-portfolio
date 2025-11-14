"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var framer_motion_1 = require("framer-motion");
var textSystem_1 = require("@/theme/textSystem");
var lucide_react_1 = require("lucide-react");
var Contact = function (_a) {
    var darkMode = _a.darkMode;
    var _b = react_1.useState(null), activeMethod = _b[0], setActiveMethod = _b[1];
    var _c = react_1.useState(false), copied = _c[0], setCopied = _c[1];
    var contactMethods = [
        {
            type: "email",
            icon: lucide_react_1.Mail,
            title: "Email",
            value: "a.sadeghi.ni@sejong.ac.kr",
            action: "Copy"
        },
        {
            type: "phone",
            icon: lucide_react_1.Phone,
            title: "Phone",
            value: "+82-2-6935-2474",
            action: "Call"
        },
        {
            type: "location",
            icon: lucide_react_1.Map,
            title: "Location",
            value: "Seoul, South Korea",
            action: "View"
        },
    ];
    var timeZones = [
        { city: "Seoul", offset: "+9", current: true },
        { city: "Tehran", offset: "+3:30", current: false },
        { city: "UTC", offset: "+0", current: false },
    ];
    var handleCopy = function (text) {
        {
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(function () { return setCopied(false); }, 2000);
        }
    };
    return (react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "relative min-h-screen py-20 overflow-hidden" },
        react_1["default"].createElement("div", { className: "absolute inset-0 pointer-events-none" },
            react_1["default"].createElement(framer_motion_1.motion.div, { animate: {
                    backgroundPosition: ["0% 0%", "100% 100%"],
                    opacity: [0.03, 0.07]
                }, transition: {
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse"
                }, className: "absolute inset-0 " + (darkMode
                    ? "bg-gradient-to-br from-blue-500/10 to-purple-500/10"
                    : "bg-gradient-to-br from-blue-200/20 to-purple-200/20"), style: {
                    backgroundSize: "400% 400%"
                } })),
        react_1["default"].createElement("div", { className: "max-w-7xl mx-auto px-4 md:px-8 relative" },
            react_1["default"].createElement("div", { className: "relative mb-16" },
                react_1["default"].createElement(framer_motion_1.motion.div, { className: "absolute inset-0 flex items-center justify-center opacity-10", initial: { opacity: 0 }, animate: { opacity: 0.1 } }, __spreadArrays(Array(3)).map(function (_, i) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: i, className: "absolute " + (darkMode ? "text-blue-400" : "text-blue-600"), animate: {
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360],
                        opacity: [0.3, 0.6, 0.3]
                    }, transition: {
                        duration: 10,
                        repeat: Infinity,
                        delay: i * 0.2
                    } },
                    react_1["default"].createElement(lucide_react_1.MessageSquare, { size: 40 }))); })),
                react_1["default"].createElement(framer_motion_1.motion.h2, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "text-4xl md:text-5xl lg:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? textSystem_1["default"].dark.gradient : textSystem_1["default"].light.gradient) + " relative z-10 mb-4" }, "Get in Touch"),
                react_1["default"].createElement(framer_motion_1.motion.p, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "text-center text-lg " + (darkMode ? "text-gray-400" : "text-gray-600") + " mb-8" }, "How about collaborating on innovative research and projects?")),
            react_1["default"].createElement("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-12 items-start" },
                react_1["default"].createElement("div", { className: "lg:col-span-3 space-y-6" }, contactMethods.map(function (method, index) {
                    var Icon = method.icon;
                    return (react_1["default"].createElement(framer_motion_1.motion.div, { key: index, initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: index * 0.1 }, onMouseEnter: function () { return setActiveMethod(method.type); }, onMouseLeave: function () { return setActiveMethod(null); }, className: "relative group p-6 rounded-xl border backdrop-blur-sm transition-all duration-300 " + (darkMode
                            ? "border-gray-700/50 hover:bg-gray-800/60"
                            : "border-gray-200/50 hover:bg-white/60") },
                        react_1["default"].createElement("div", { className: "flex items-start gap-4" },
                            react_1["default"].createElement("div", { className: "p-3 rounded-lg " + (darkMode ? "bg-gray-700/50" : "bg-gray-100/50") },
                                react_1["default"].createElement(Icon, { className: activeMethod === method.type
                                        ? "text-blue-400"
                                        : darkMode
                                            ? "text-gray-400"
                                            : "text-gray-600", size: 24 })),
                            react_1["default"].createElement("div", { className: "flex-1" },
                                react_1["default"].createElement("h3", { className: "text-xl font-bold mb-1 " + (darkMode
                                        ? textSystem_1["default"].dark.primary
                                        : textSystem_1["default"].light.primary) }, method.title),
                                react_1["default"].createElement("p", { className: "" + (darkMode
                                        ? textSystem_1["default"].dark.tertiary
                                        : textSystem_1["default"].light.tertiary) }, method.value)),
                            react_1["default"].createElement(framer_motion_1.motion.button, { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 }, onClick: function () {
                                    return method.type === "email" && handleCopy(method.value);
                                }, className: "px-4 py-2 rounded-lg " + (darkMode
                                    ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                                    : "bg-blue-100 text-blue-800 hover:bg-blue-200") }, method.type === "email" ? (react_1["default"].createElement(react_1["default"].Fragment, null, copied ? (react_1["default"].createElement("div", { className: "flex items-center gap-2" },
                                react_1["default"].createElement(lucide_react_1.CheckCircle, { size: 16 }),
                                "Copied!")) : (react_1["default"].createElement("div", { className: "flex items-center gap-2" },
                                react_1["default"].createElement(lucide_react_1.Copy, { size: 16 }),
                                "Copy")))) : (react_1["default"].createElement("div", { className: "flex items-center gap-2" },
                                react_1["default"].createElement(lucide_react_1.Send, { size: 16 }),
                                method.action))))));
                })),
                react_1["default"].createElement("div", { className: "lg:col-span-2 space-y-6" },
                    react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "p-6 rounded-xl border backdrop-blur-sm " + (darkMode
                            ? "border-gray-700/50 bg-gray-800/40"
                            : "border-gray-200/50 bg-white/40") },
                        react_1["default"].createElement("div", { className: "flex items-center gap-3 mb-4" },
                            react_1["default"].createElement(lucide_react_1.Clock, { className: darkMode ? "text-blue-400" : "text-blue-600", size: 24 }),
                            react_1["default"].createElement("h3", { className: "text-xl font-bold " + (darkMode
                                    ? textSystem_1["default"].dark.primary
                                    : textSystem_1["default"].light.primary) }, "Time Zones")),
                        react_1["default"].createElement("div", { className: "space-y-4" }, timeZones.map(function (zone, index) { return (react_1["default"].createElement("div", { key: index, className: "flex justify-between items-center " + (zone.current ? "opacity-100" : "opacity-70") },
                            react_1["default"].createElement("span", { className: darkMode
                                    ? textSystem_1["default"].dark.secondary
                                    : textSystem_1["default"].light.secondary }, zone.city),
                            react_1["default"].createElement("span", { className: (darkMode ? "text-blue-400" : "text-blue-600") + " font-mono" },
                                "UTC",
                                zone.offset))); }))),
                    react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "p-6 rounded-xl border backdrop-blur-sm " + (darkMode
                            ? "border-gray-700/50 bg-gray-800/40"
                            : "border-gray-200/50 bg-white/40") },
                        react_1["default"].createElement("div", { className: "flex items-center gap-3 mb-4" },
                            react_1["default"].createElement(lucide_react_1.Building, { className: darkMode ? "text-blue-400" : "text-blue-600", size: 24 }),
                            react_1["default"].createElement("h3", { className: "text-xl font-bold " + (darkMode
                                    ? textSystem_1["default"].dark.primary
                                    : textSystem_1["default"].light.primary) }, "Office Location")),
                        react_1["default"].createElement("p", { className: "mb-2 " + (darkMode
                                ? textSystem_1["default"].dark.secondary
                                : textSystem_1["default"].light.secondary) }, "Department of Computer Science & Engineering"),
                        react_1["default"].createElement("p", { className: "mb-4 " + (darkMode
                                ? textSystem_1["default"].dark.tertiary
                                : textSystem_1["default"].light.tertiary) }, "Sejong University, Seoul, South Korea"),
                        react_1["default"].createElement(framer_motion_1.motion.button, { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }, className: "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg " + (darkMode
                                ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                                : "bg-blue-100 text-blue-800 hover:bg-blue-200") },
                            react_1["default"].createElement(lucide_react_1.Globe, { size: 16 }),
                            "View on Map"))))),
        react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "flex justify-center" },
            react_1["default"].createElement(framer_motion_1.motion.button, { whileHover: {
                    scale: 1.05,
                    boxShadow: "0 10px 30px -10px rgba(79, 70, 229, 0.4)"
                }, whileTap: { scale: 0.95 }, className: "relative group px-8 py-4 rounded-full overflow-hidden " + (darkMode
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                    : "bg-gradient-to-r from-blue-500 to-purple-500 text-white"), onClick: function () { return (window.location.href = "/contact"); } },
                react_1["default"].createElement(framer_motion_1.motion.div, { className: "absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300", style: { mixBlendMode: "overlay" } }),
                react_1["default"].createElement("div", { className: "relative flex items-center gap-2" },
                    react_1["default"].createElement(lucide_react_1.MessageSquare, { className: "w-5 h-5" }),
                    react_1["default"].createElement("span", { className: "font-semibold" }, "Let's Connect")),
                react_1["default"].createElement("div", { className: "absolute inset-0 rounded-full border-2 border-white/20" })))));
};
exports["default"] = Contact;
