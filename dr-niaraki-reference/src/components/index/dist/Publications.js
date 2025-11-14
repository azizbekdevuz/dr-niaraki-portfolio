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
var Publications = function (_a) {
    var darkMode = _a.darkMode;
    var _b = react_1.useState(null), hoveredPub = _b[0], setHoveredPub = _b[1];
    var _c = react_1.useState("2024"), activeYear = _c[0], setActiveYear = _c[1];
    var _d = react_1.useState(false), isButtonHovered = _d[0], setIsButtonHovered = _d[1];
    var publications = [
        {
            title: "Enhancing Flood-Prone Area Mapping",
            description: "Fine-tuning KNN algorithm for flood susceptibility mapping in natural hazards research.",
            journal: "International Journal of Digital Earth",
            year: "2024",
            type: "research"
        },
        {
            title: "AI and Plant Disease Detection",
            description: "Pioneering methods for early-stage plant disease detection using advanced AI.",
            journal: "Frontiers in Plant Science",
            year: "2024",
            type: "article"
        },
        {
            title: "GeoAI in Urban Environments",
            description: "Exploring multi-pollution variability with geospatial AI-driven modeling.",
            journal: "International Journal of Digital Earth",
            year: "2024",
            type: "research"
        },
        {
            title: "Tumor Detection with AI",
            description: "Deep learning advancements for multimodality imaging in tumor diagnosis.",
            journal: "Journal of X-Ray Science and Technology",
            year: "2024",
            type: "article"
        },
        {
            title: "Virtual Reality and Education",
            description: "Developing immersive VR games for education using GIS and AR.",
            journal: "Sustainability",
            year: "2021",
            type: "research"
        },
        {
            title: "Flood Susceptibility Optimization",
            description: "Combining ensemble machine learning with evolutionary algorithms.",
            journal: "Environmental Pollution",
            year: "2023",
            type: "article"
        },
    ];
    var years = __spreadArrays(new Set(publications.map(function (pub) { return pub.year; }))).sort(function (a, b) { return Number(b) - Number(a); });
    var filteredPublications = publications.filter(function (pub) { return pub.year === activeYear; });
    return (react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5 }, className: "relative min-h-screen py-20" },
        react_1["default"].createElement("div", { className: "max-w-7xl mx-auto px-4 md:px-8" },
            react_1["default"].createElement("div", { className: "relative mb-16" },
                react_1["default"].createElement(framer_motion_1.motion.div, { className: "absolute inset-0 flex items-center justify-center" }, __spreadArrays(Array(3)).map(function (_, i) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: i, className: "absolute " + (darkMode ? "text-blue-400" : "text-blue-600"), animate: {
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.2, 1],
                        x: Math.sin(i * 2) * 50,
                        y: Math.cos(i * 2) * 50
                    }, transition: { duration: 3, repeat: Infinity, delay: i * 0.2 } },
                    react_1["default"].createElement(lucide_react_1.Quote, { size: 24 }))); })),
                react_1["default"].createElement(framer_motion_1.motion.h2, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "text-4xl md:text-5xl lg:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? textSystem_1["default"].dark.gradient : textSystem_1["default"].light.gradient) + " relative z-10" }, "Publications")),
            react_1["default"].createElement("div", { className: "flex justify-center mb-12" },
                react_1["default"].createElement("div", { className: "inline-flex rounded-xl p-1 " + (darkMode ? "bg-gray-800/40" : "bg-white/40") + " backdrop-blur-sm" }, years.map(function (year) { return (react_1["default"].createElement(framer_motion_1.motion.button, { key: year, onClick: function () { return setActiveYear(year); }, className: "relative px-6 py-2 rounded-lg text-lg font-semibold transition-colors duration-300 " + (activeYear === year
                        ? darkMode
                            ? "text-blue-300"
                            : "text-blue-800"
                        : darkMode
                            ? "text-gray-400 hover:text-gray-300"
                            : "text-gray-600 hover:text-gray-800") },
                    react_1["default"].createElement("span", { className: "relative z-10 flex items-center gap-2" },
                        react_1["default"].createElement(lucide_react_1.Calendar, { size: 16 }),
                        year),
                    activeYear === year && (react_1["default"].createElement(framer_motion_1.motion.div, { layoutId: "activeTab", className: "absolute inset-0 rounded-lg " + (darkMode ? "bg-blue-500/20" : "bg-blue-100"), transition: { type: "spring", duration: 0.6 } })))); }))),
            react_1["default"].createElement(framer_motion_1.AnimatePresence, { mode: "wait" },
                react_1["default"].createElement(framer_motion_1.motion.div, { key: activeYear, initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.3 }, className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center" }, filteredPublications.map(function (pub, index) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: pub.year + "-" + index, initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { delay: index * 0.1 }, onHoverStart: function () { return setHoveredPub(pub.year + "-" + index); }, onHoverEnd: function () { return setHoveredPub(null); }, className: "w-full max-w-[360px]" },
                    react_1["default"].createElement("div", { className: "h-full p-6 rounded-xl border backdrop-blur-sm transition-all duration-300 " + (darkMode
                            ? "border-gray-700/50 " + (hoveredPub === pub.year + "-" + index ? "bg-gray-800/60" : "bg-gray-800/40")
                            : "border-gray-200/50 " + (hoveredPub === pub.year + "-" + index ? "bg-white/60" : "bg-white/40")) },
                        react_1["default"].createElement("div", { className: "flex flex-col h-full" },
                            react_1["default"].createElement("div", { className: "flex items-start gap-4 mb-4" },
                                react_1["default"].createElement("div", { className: "p-3 rounded-lg " + (darkMode ? "bg-gray-700/50" : "bg-gray-100/50") },
                                    react_1["default"].createElement(lucide_react_1.BookOpen, { className: darkMode ? "text-blue-400" : "text-blue-600", size: 24 })),
                                react_1["default"].createElement("h3", { className: "text-xl font-bold " + (darkMode
                                        ? textSystem_1["default"].dark.primary
                                        : textSystem_1["default"].light.primary) }, pub.title)),
                            react_1["default"].createElement("p", { className: "mb-6 flex-grow " + (darkMode
                                    ? textSystem_1["default"].dark.tertiary
                                    : textSystem_1["default"].light.tertiary) }, pub.description),
                            react_1["default"].createElement("div", { className: "flex items-center justify-between pt-4 border-t " + (darkMode ? "border-gray-700/30" : "border-gray-200/30") },
                                react_1["default"].createElement("span", { className: "text-sm " + (darkMode ? "text-blue-400" : "text-blue-600") }, pub.journal),
                                react_1["default"].createElement(framer_motion_1.motion.button, { whileHover: { x: 5 }, className: "flex items-center gap-2 text-sm " + (darkMode
                                        ? "text-blue-400 hover:text-blue-300"
                                        : "text-blue-600 hover:text-blue-700") },
                                    "View paper",
                                    react_1["default"].createElement(lucide_react_1.ExternalLink, { size: 16 }))))))); }))),
            react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, className: "flex justify-center mt-8" },
                react_1["default"].createElement(framer_motion_1.motion.a, { href: "/publications", onHoverStart: function () { return setIsButtonHovered(true); }, onHoverEnd: function () { return setIsButtonHovered(false); }, className: "group relative overflow-hidden rounded-full inline-flex items-center gap-2 px-8 py-3 font-semibold transition-all duration-300 z-20 " + (darkMode
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : "bg-blue-600 hover:bg-blue-700 text-white") },
                    react_1["default"].createElement(framer_motion_1.motion.div, { className: "absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500", animate: {
                            x: isButtonHovered ? ["0%", "100%"] : "0%"
                        }, transition: {
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "mirror"
                        } }),
                    react_1["default"].createElement("span", { className: "relative z-10 flex items-center gap-2" },
                        "View All Publications",
                        react_1["default"].createElement(framer_motion_1.motion.div, { animate: {
                                x: isButtonHovered ? [0, 5, 0] : 0
                            }, transition: {
                                duration: 1,
                                repeat: Infinity
                            } },
                            react_1["default"].createElement(lucide_react_1.ArrowRight, { size: 20 }))))),
            react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, className: "flex justify-center mt-8" },
                react_1["default"].createElement(framer_motion_1.motion.a, { href: "/patents", onHoverStart: function () { return setIsButtonHovered(true); }, onHoverEnd: function () { return setIsButtonHovered(false); }, className: "group relative overflow-hidden rounded-full inline-flex items-center gap-2 px-8 py-3 font-semibold transition-all duration-300 z-20 " + (darkMode
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : "bg-blue-600 hover:bg-blue-700 text-white") },
                    react_1["default"].createElement(framer_motion_1.motion.div, { className: "absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500", animate: {
                            x: isButtonHovered ? ["0%", "100%"] : "0%"
                        }, transition: {
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "mirror"
                        } }),
                    react_1["default"].createElement("span", { className: "relative z-10 flex items-center gap-2" },
                        "View All Patents",
                        react_1["default"].createElement(framer_motion_1.motion.div, { animate: {
                                x: isButtonHovered ? [0, 5, 0] : 0
                            }, transition: {
                                duration: 1,
                                repeat: Infinity
                            } },
                            react_1["default"].createElement(lucide_react_1.ArrowRight, { size: 20 }))))))));
};
exports["default"] = Publications;
