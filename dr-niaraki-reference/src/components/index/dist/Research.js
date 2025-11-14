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
var Research = function (_a) {
    var darkMode = _a.darkMode;
    var _b = react_1.useState(null), showModal = _b[0], setShowModal = _b[1];
    var _c = react_1.useState(null), setHoveredProject = _c[1];
    var _d = react_1.useState("all"), activeFilter = _d[0], setActiveFilter = _d[1];
    var categories = [
        { id: "all", label: "All Research", icon: lucide_react_1.Book },
        { id: "xr", label: "XR & Metaverse", icon: lucide_react_1.Globe },
        { id: "ai", label: "AI & Computing", icon: lucide_react_1.Brain },
        { id: "health", label: "Healthcare", icon: lucide_react_1.HeartPulse },
    ];
    var researchProjects = [
        {
            title: "Super-Realistic XR Technology for the Metaverse",
            description: "Exploring interconnected immersive environments for XR and Metaverse applications, funded by the Ministry of Science, South Korea.",
            duration: "2022 - 2030",
            details: "This project aims to create a super-realistic Metaverse experience using advanced XR technologies. The research focuses on immersive environments, leveraging cutting-edge graphics and AI to enhance user interaction and experience.",
            category: "xr",
            icon: lucide_react_1.Network,
            stats: {
                publications: 12,
                citations: 145,
                collaborators: 8
            },
            status: "active"
        },
        {
            title: "Mobile Virtual Reality Research Center",
            description: "Innovative VR solutions for mobile platforms under the Korean Ministry of Science and ICT.",
            duration: "2017 - 2021",
            details: "The Mobile VR Research Center pioneered VR solutions for mobile devices, advancing accessible immersive experiences.",
            category: "xr",
            icon: lucide_react_1.CircuitBoard,
            stats: {
                publications: 25,
                citations: 320,
                collaborators: 15
            },
            status: "completed"
        },
        {
            title: "Geo-AI and Disaster Management",
            description: "Geo-AI applications for mapping natural hazards and supporting decision-making processes.",
            duration: "Ongoing",
            details: "Geo-AI and Disaster Management integrates AI in geographic information systems to predict and manage natural hazards.",
            category: "ai",
            icon: lucide_react_1.Brain,
            stats: {
                publications: 8,
                citations: 95,
                collaborators: 6
            },
            status: "active"
        },
        {
            title: "Healthcare and Telemedicine Projects",
            description: "Advancing healthcare accessibility with GIS-based telemedicine solutions in partnership with the UN and other agencies.",
            duration: "Completed",
            details: "This initiative improved telemedicine by integrating GIS to enhance healthcare accessibility in remote areas.",
            category: "health",
            icon: lucide_react_1.HeartPulse,
            stats: {
                publications: 15,
                citations: 180,
                collaborators: 12
            },
            status: "completed"
        },
        {
            title: "International Research Collaborations",
            description: "Collaborative projects with ETRI, KAIST, and other global institutions on Geo-AI and ICT development.",
            duration: "Ongoing",
            details: "Engaging with institutions like ETRI and KAIST, this project explores global research initiatives in Geo-AI and ICT.",
            category: "ai",
            icon: lucide_react_1.Globe,
            stats: {
                publications: 18,
                citations: 210,
                collaborators: 20
            },
            status: "active"
        },
    ];
    var filteredProjects = activeFilter === "all"
        ? researchProjects
        : researchProjects.filter(function (project) { return project.category === activeFilter; });
    return (react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5 }, className: "relative min-h-screen" },
        react_1["default"].createElement("div", { className: "max-w-7xl mx-auto px-4 md:px-8 py-16" },
            react_1["default"].createElement("div", { className: "relative mb-16" },
                react_1["default"].createElement(framer_motion_1.motion.div, { className: "absolute inset-0 flex items-center justify-center", initial: { opacity: 0 }, animate: { opacity: 0.1 } }, __spreadArrays(Array(5)).map(function (_, i) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: i, className: "absolute " + (darkMode ? "text-blue-400" : "text-blue-600"), initial: { opacity: 0, scale: 0.5 }, animate: {
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.2, 1],
                        x: Math.sin(i) * 100,
                        y: Math.cos(i) * 100
                    }, transition: {
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2
                    } },
                    react_1["default"].createElement(lucide_react_1.Sparkles, { size: 24 }))); })),
                react_1["default"].createElement(framer_motion_1.motion.h2, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "text-4xl md:text-5xl lg:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? textSystem_1["default"].dark.gradient : textSystem_1["default"].light.gradient) + " relative z-10" }, "Research Highlights")),
            react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "flex flex-wrap justify-center gap-4 mb-12" }, categories.map(function (category) {
                var Icon = category.icon;
                return (react_1["default"].createElement(framer_motion_1.motion.button, { key: category.id, onClick: function () { return setActiveFilter(category.id); }, whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 }, className: "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 " + (activeFilter === category.id
                        ? darkMode
                            ? "bg-blue-500/20 text-blue-300"
                            : "bg-blue-100 text-blue-800"
                        : darkMode
                            ? "bg-gray-800/40 hover:bg-gray-700/50"
                            : "bg-white/40 hover:bg-white/60") },
                    react_1["default"].createElement(Icon, { size: 20 }),
                    category.label));
            })),
            react_1["default"].createElement("div", { className: "flex flex-col justify-center w-full" },
                react_1["default"].createElement("div", { className: "w-full", style: { maxWidth: "1200px" } },
                    react_1["default"].createElement(framer_motion_1.motion.div, { className: "grid gap-8", style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, 360px)",
                            justifyContent: "center",
                            width: "100%"
                        } },
                        react_1["default"].createElement(framer_motion_1.AnimatePresence, { mode: "popLayout" }, filteredProjects.map(function (project, index) {
                            var Icon = project.icon;
                            return (react_1["default"].createElement(framer_motion_1.motion.div, { key: project.title, layout: true, initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 }, transition: { duration: 0.3, delay: index * 0.1 }, onHoverStart: function () {
                                    return setHoveredProject(project.title || null);
                                }, onHoverEnd: function () { return setHoveredProject(null); }, className: "relative group w-full rounded-xl " + (darkMode ? "bg-gray-800/40" : "bg-white/40") + " backdrop-blur-sm border " + (darkMode ? "border-gray-700/50" : "border-gray-200/50") },
                                react_1["default"].createElement("div", { className: "absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full text-sm " + (project.status === "active"
                                        ? darkMode
                                            ? "bg-green-500/20 text-green-300"
                                            : "bg-green-100 text-green-800"
                                        : darkMode
                                            ? "bg-gray-500/20 text-gray-300"
                                            : "bg-gray-100 text-gray-800") },
                                    react_1["default"].createElement(lucide_react_1.Activity, { size: 14 }),
                                    project.status === "active" ? "Active" : "Completed"),
                                react_1["default"].createElement("div", { className: "p-8 h-full flex flex-col" },
                                    react_1["default"].createElement("div", { className: "flex items-start gap-4 mb-4" },
                                        react_1["default"].createElement("div", { className: "p-3 rounded-lg " + (darkMode ? "bg-gray-700/50" : "bg-gray-100/50") },
                                            react_1["default"].createElement(Icon, { size: 24, className: darkMode ? "text-blue-400" : "text-blue-600" })),
                                        react_1["default"].createElement("div", { className: "flex-1" },
                                            react_1["default"].createElement("h3", { className: "text-xl font-bold " + (darkMode
                                                    ? textSystem_1["default"].dark.primary
                                                    : textSystem_1["default"].light.primary) }, project.title),
                                            react_1["default"].createElement("div", { className: "flex items-center gap-2 mt-2" },
                                                react_1["default"].createElement(lucide_react_1.Clock, { size: 14, className: darkMode ? "text-gray-400" : "text-gray-600" }),
                                                react_1["default"].createElement("span", { className: "text-sm" }, project.duration)))),
                                    react_1["default"].createElement("div", { className: "flex-grow" },
                                        react_1["default"].createElement("p", { className: "mb-6 " + (darkMode
                                                ? textSystem_1["default"].dark.tertiary
                                                : textSystem_1["default"].light.tertiary) }, project.description)),
                                    react_1["default"].createElement("div", { className: "mt-auto" },
                                        react_1["default"].createElement("div", { className: "grid grid-cols-3 gap-4 mb-6" }, Object.entries(project.stats).map(function (_a) {
                                            var key = _a[0], value = _a[1];
                                            return (react_1["default"].createElement("div", { key: key, className: "text-center" },
                                                react_1["default"].createElement("div", { className: "text-lg font-bold " + (darkMode
                                                        ? textSystem_1["default"].dark.primary
                                                        : textSystem_1["default"].light.primary) }, value),
                                                react_1["default"].createElement("div", { className: "text-sm " + (darkMode
                                                        ? textSystem_1["default"].dark.tertiary
                                                        : textSystem_1["default"].light.tertiary) }, key)));
                                        })),
                                        react_1["default"].createElement(framer_motion_1.motion.button, { whileHover: { x: 5 }, onClick: function () { return setShowModal(project); }, className: "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg " + (darkMode
                                                ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                                                : "bg-blue-100 text-blue-800 hover:bg-blue-200") + " transition-colors duration-300" },
                                            "Learn more",
                                            react_1["default"].createElement(lucide_react_1.ArrowRight, { size: 16 }))))));
                        }))))),
            react_1["default"].createElement(framer_motion_1.AnimatePresence, null, showModal && (react_1["default"].createElement("div", { className: "fixed inset-0 flex items-center justify-center z-50" },
                react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "absolute inset-0 bg-black/50 backdrop-blur-sm", onClick: function () { return setShowModal(null); } }),
                react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, scale: 0.9, y: 20 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.9, y: 20 }, className: "relative w-11/12 max-w-2xl p-8 rounded-xl " + (darkMode ? "bg-gray-900" : "bg-white") + " shadow-xl" },
                    react_1["default"].createElement("div", { className: "mb-6" },
                        react_1["default"].createElement("h3", { className: "text-2xl font-bold mb-4 " + (darkMode
                                ? textSystem_1["default"].dark.primary
                                : textSystem_1["default"].light.primary) }, showModal.title),
                        react_1["default"].createElement("p", { className: "mb-4 " + (darkMode
                                ? textSystem_1["default"].dark.secondary
                                : textSystem_1["default"].light.secondary) }, showModal.details),
                        react_1["default"].createElement("div", { className: "grid grid-cols-3 gap-6 mt-6" }, Object.entries(showModal.stats).map(function (_a) {
                            var key = _a[0], value = _a[1];
                            return (react_1["default"].createElement("div", { key: key, className: "p-4 rounded-lg " + (darkMode ? "bg-gray-800/50" : "bg-gray-100/50") },
                                react_1["default"].createElement("div", { className: "text-2xl font-bold mb-1 " + (darkMode
                                        ? textSystem_1["default"].dark.primary
                                        : textSystem_1["default"].light.primary) }, value),
                                react_1["default"].createElement("div", { className: "text-sm " + (darkMode
                                        ? textSystem_1["default"].dark.tertiary
                                        : textSystem_1["default"].light.tertiary) }, key)));
                        }))),
                    react_1["default"].createElement("div", { className: "flex items-center justify-between " + (darkMode
                            ? "border-t border-gray-700"
                            : "border-t border-gray-200") + " pt-4" },
                        react_1["default"].createElement("div", { className: "flex items-center gap-2 " + (darkMode ? "text-gray-400" : "text-gray-600") },
                            react_1["default"].createElement(lucide_react_1.Clock, { size: 16 }),
                            react_1["default"].createElement("span", null, showModal.duration)),
                        react_1["default"].createElement(framer_motion_1.motion.button, { whileHover: { scale: 1.1 }, whileTap: { scale: 0.9 }, onClick: function () { return setShowModal(null); }, className: "p-2 rounded-full " + (darkMode
                                ? "bg-gray-800 hover:bg-gray-700"
                                : "bg-gray-100 hover:bg-gray-200") },
                            react_1["default"].createElement(lucide_react_1.X, { size: 20 })))))))),
        react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, className: "flex justify-center mt-8 relative z-20" },
            react_1["default"].createElement(framer_motion_1.motion.a, { href: "/research", whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 }, className: "flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 " + (darkMode
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white"
                    : "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white") },
                "Explore All Research",
                react_1["default"].createElement(lucide_react_1.ExternalLink, { size: 20 })))));
};
exports["default"] = Research;
