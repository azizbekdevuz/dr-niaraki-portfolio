"use strict";
exports.__esModule = true;
var react_1 = require("react");
var framer_motion_1 = require("framer-motion");
var lucide_react_1 = require("lucide-react");
var dataComponents_1 = require("./aboutSection/dataComponents");
var VideoS_1 = require("./inner/VideoS");
var useDeviceDetect_1 = require("@/hooks/useDeviceDetect");
var About = function (_a) {
    var darkMode = _a.darkMode;
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    var _b = react_1.useState(null), expandedExp = _b[0], setExpandedExp = _b[1];
    var _c = react_1.useState(0), expandedJourney = _c[0], setExpandedJourney = _c[1];
    var _d = react_1.useState(null), expandedAward = _d[0], setExpandedAward = _d[1];
    // Animation variants
    var fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: function (i) { return ({
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: i * 0.1 }
        }); }
    };
    return (react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5 }, className: "relative min-h-screen" },
        react_1["default"].createElement("div", { className: "mx-auto " + (isMobile ? 'px-4 py-10' : 'max-w-7xl px-4 md:px-8 py-16') },
            react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "text-center " + (isMobile ? 'mb-8' : 'mb-16') },
                react_1["default"].createElement("h2", { className: (isMobile ? 'text-3xl' : 'text-4xl md:text-5xl') + " font-bold " + (darkMode ? 'text-white' : 'text-slate-800') }, "About Dr. Sadeghi-Niaraki"),
                react_1["default"].createElement("p", { className: "mt-4 " + (isMobile ? 'text-lg' : 'text-xl') + " " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "XR, Geo-AI, Urban Analytics, and more")),
            react_1["default"].createElement("div", { className: (isMobile ? 'flex flex-col space-y-6' : 'grid grid-cols-1 lg:grid-cols-2 gap-8') + " mb-16" },
                react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, x: isMobile ? 0 : -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.2 }, className: "flex justify-center" },
                    react_1["default"].createElement("div", { className: "aspect-video w-full rounded-xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-700 bg-black" },
                        react_1["default"].createElement(VideoS_1["default"], { darkMode: darkMode }))),
                react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, x: isMobile ? 0 : 20 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.2 }, className: "rounded-xl " + (isMobile ? 'p-5' : 'p-8') + " " + (darkMode ? 'bg-slate-800/80' : 'bg-white/80') + " backdrop-blur-sm shadow-md" },
                    react_1["default"].createElement("div", { className: "flex " + (isMobile ? 'flex-col items-center text-center' : 'items-center space-x-6') + " mb-6" },
                        react_1["default"].createElement("img", { src: "/assets/images/contact-image.png", alt: "Dr. Sadeghi-Niaraki", className: (isMobile ? 'w-16 h-16 mb-4' : 'w-20 h-20') + " rounded-full object-cover border-2 border-blue-400" }),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h3", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-white' : 'text-slate-800') }, "Dr. Sadeghi-Niaraki"),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-base' : 'text-lg') + " " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "Associate Professor"),
                            react_1["default"].createElement("p", { className: "text-sm " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, "XR, Geo-AI, Urban Analytics"))),
                    react_1["default"].createElement("div", { className: "grid grid-cols-3 gap-4 mb-6" },
                        react_1["default"].createElement("div", { className: "text-center " + (isMobile ? 'p-3' : 'p-4') + " rounded-lg " + (darkMode ? 'bg-slate-700/80' : 'bg-slate-100/80') },
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "100+"),
                            react_1["default"].createElement("p", { className: "text-sm " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, "Publications")),
                        react_1["default"].createElement("div", { className: "text-center " + (isMobile ? 'p-3' : 'p-4') + " rounded-lg " + (darkMode ? 'bg-slate-700/80' : 'bg-slate-100/80') },
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "15+"),
                            react_1["default"].createElement("p", { className: "text-sm " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, "Years")),
                        react_1["default"].createElement("div", { className: "text-center " + (isMobile ? 'p-3' : 'p-4') + " rounded-lg " + (darkMode ? 'bg-slate-700/80' : 'bg-slate-100/80') },
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "30+"),
                            react_1["default"].createElement("p", { className: "text-sm " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, "Projects"))),
                    react_1["default"].createElement("p", { className: "text-base " + (darkMode ? 'text-slate-300' : 'text-slate-600') + " " + (isMobile ? 'text-center' : '') }, "Iranian scholar and researcher, Associate Professor at Sejong University."))),
            react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, className: "" + (isMobile ? 'mb-10' : 'mb-16') },
                react_1["default"].createElement("div", { className: "flex items-center space-x-3 mb-6" },
                    react_1["default"].createElement(lucide_react_1.Calendar, { className: "" + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 20 : 24 }),
                    react_1["default"].createElement("h2", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-white' : 'text-slate-800') }, "Academic Journey")),
                react_1["default"].createElement("div", { className: "" + (isMobile ? 'space-y-4' : 'grid grid-cols-1 md:grid-cols-2 gap-4') }, dataComponents_1.academicJourney.map(function (item, idx) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: idx, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: idx * 0.1 }, onClick: function () { return setExpandedJourney(expandedJourney === idx ? null : idx); }, className: "cursor-pointer rounded-lg " + (isMobile ? 'p-4' : 'p-6') + " transition backdrop-blur-sm " + (darkMode ? 'bg-slate-800/80 hover:bg-slate-700/80' : 'bg-white/80 hover:bg-slate-50/80') + " shadow-sm border " + (expandedJourney === idx
                        ? darkMode ? 'border-blue-400' : 'border-blue-500'
                        : darkMode ? 'border-slate-700' : 'border-slate-200') },
                    react_1["default"].createElement("div", { className: "flex items-center justify-between" },
                        react_1["default"].createElement("div", { className: "flex items-center space-x-4" },
                            react_1["default"].createElement(lucide_react_1.GraduationCap, { className: "" + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 18 : 20 }),
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("h3", { className: (isMobile ? 'text-base' : 'text-lg') + " font-semibold " + (darkMode ? 'text-white' : 'text-slate-800') }, item.title),
                                react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, item.institution),
                                react_1["default"].createElement("p", { className: "text-xs " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, item.year))),
                        react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "transition transform " + (expandedJourney === idx ? 'rotate-90' : '') + " \n                    " + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 16 : 20 })),
                    expandedJourney === idx && (react_1["default"].createElement("div", { className: "mt-4 " + (isMobile ? 'p-3' : 'p-4') + " rounded " + (darkMode ? 'bg-slate-700/50' : 'bg-slate-100') },
                        react_1["default"].createElement("p", { className: (isMobile ? 'text-sm' : '') + " " + (darkMode ? 'text-slate-300' : 'text-slate-600') }, item.details))))); }))),
            react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.4 }, className: "" + (isMobile ? 'mb-10' : 'mb-16') },
                react_1["default"].createElement("div", { className: "flex items-center space-x-3 mb-6" },
                    react_1["default"].createElement(lucide_react_1.Briefcase, { className: "" + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 20 : 24 }),
                    react_1["default"].createElement("h2", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-white' : 'text-slate-800') }, "Professional Experience")),
                react_1["default"].createElement("div", { className: "space-y-4" }, dataComponents_1.experiences.map(function (exp, idx) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: idx, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: idx * 0.1 }, onClick: function () { return setExpandedExp(expandedExp === idx ? null : idx); }, className: "cursor-pointer rounded-lg " + (isMobile ? 'p-4' : 'p-6') + " transition backdrop-blur-sm " + (darkMode ? 'bg-slate-800/80 hover:bg-slate-700/80' : 'bg-white/80 hover:bg-slate-50/80') + " shadow-sm border " + (expandedExp === idx
                        ? darkMode ? 'border-blue-400' : 'border-blue-500'
                        : darkMode ? 'border-slate-700' : 'border-slate-200') },
                    react_1["default"].createElement("div", { className: "flex items-center justify-between" },
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h3", { className: (isMobile ? 'text-base' : 'text-lg') + " font-semibold " + (darkMode ? 'text-white' : 'text-slate-800') }, exp.position),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, exp.institution),
                            react_1["default"].createElement("p", { className: "text-xs " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, exp.duration)),
                        react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "transition transform " + (expandedExp === idx ? 'rotate-90' : '') + " \n                    " + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 16 : 20 })),
                    expandedExp === idx && (react_1["default"].createElement("div", { className: "mt-4 space-y-4 " + (darkMode ? 'text-slate-300' : 'text-slate-600') + " " + (isMobile ? 'text-sm' : '') },
                        react_1["default"].createElement("p", null, exp.details),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h4", { className: "font-semibold mb-2 " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "Key Projects"),
                            react_1["default"].createElement("div", { className: "grid " + (isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2') + " gap-2" }, exp.projects.map(function (project, i) { return (react_1["default"].createElement("div", { key: i, className: (isMobile ? 'p-2 text-xs' : 'p-3 text-sm') + " rounded " + (darkMode ? 'bg-slate-700' : 'bg-slate-100') }, project)); }))),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h4", { className: "font-semibold mb-2 " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, "Achievements"),
                            react_1["default"].createElement("div", { className: "grid " + (isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2') + " gap-2" }, exp.achievements.map(function (achievement, i) { return (react_1["default"].createElement("div", { key: i, className: (isMobile ? 'p-2 text-xs' : 'p-3 text-sm') + " rounded " + (darkMode ? 'bg-slate-700' : 'bg-slate-100') }, achievement)); }))))))); }))),
            react_1["default"].createElement(framer_motion_1.motion.section, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.5 }, className: "" + (isMobile ? 'mb-10' : 'mb-16') },
                react_1["default"].createElement("div", { className: "flex items-center space-x-3 mb-6" },
                    react_1["default"].createElement(lucide_react_1.Award, { className: "" + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 20 : 24 }),
                    react_1["default"].createElement("h2", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? 'text-white' : 'text-slate-800') }, "Awards & Recognition")),
                react_1["default"].createElement("div", { className: "" + (isMobile ? 'space-y-4' : 'grid grid-cols-1 md:grid-cols-2 gap-4') }, dataComponents_1.awards.map(function (award, idx) { return (react_1["default"].createElement(framer_motion_1.motion.div, { key: idx, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: idx * 0.1 }, onClick: function () { return setExpandedAward(expandedAward === idx ? null : idx); }, className: "cursor-pointer rounded-lg " + (isMobile ? 'p-4' : 'p-6') + " transition backdrop-blur-sm " + (darkMode ? 'bg-slate-800/80 hover:bg-slate-700/80' : 'bg-white/80 hover:bg-slate-50/80') + " shadow-sm border " + (expandedAward === idx
                        ? darkMode ? 'border-blue-400' : 'border-blue-500'
                        : darkMode ? 'border-slate-700' : 'border-slate-200') },
                    react_1["default"].createElement("div", { className: "flex justify-between items-center" },
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h3", { className: (isMobile ? 'text-base' : 'text-lg') + " font-semibold " + (darkMode ? 'text-white' : 'text-slate-800') }, award.award),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? 'text-blue-300' : 'text-blue-600') }, award.organization),
                            react_1["default"].createElement("p", { className: "text-xs " + (darkMode ? 'text-slate-400' : 'text-slate-500') }, award.year)),
                        react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "transition transform " + (expandedAward === idx ? 'rotate-90' : '') + " \n                    " + (darkMode ? 'text-blue-300' : 'text-blue-600'), size: isMobile ? 16 : 20 })),
                    expandedAward === idx && (react_1["default"].createElement("div", { className: "mt-4 space-y-2 " + (darkMode ? 'text-slate-300' : 'text-slate-600') + " " + (isMobile ? 'text-sm' : '') },
                        react_1["default"].createElement("p", null, award.details),
                        react_1["default"].createElement("div", { className: "inline-block px-4 py-2 mt-2 rounded-full " + (isMobile ? 'text-xs' : 'text-sm') + " \n                      " + (darkMode ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-700') }, award.impact))))); }))),
            react_1["default"].createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.6 }, className: "flex justify-center" },
                react_1["default"].createElement("button", { className: (isMobile ? 'px-6 py-3 text-base' : 'px-8 py-4 text-lg') + " rounded-lg font-semibold transition-all \n              " + (darkMode
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
                        : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white') + " shadow-lg", onClick: function () { return window.location.href = '/about'; } }, "Explore Full Story")))));
};
exports["default"] = About;
