"use strict";
exports.__esModule = true;
exports.LocationDisplay = exports.NavigationButton = exports.AwardItem = exports.ExperienceItem = exports.AcademicTimeline = exports.PersonalInfo = exports.AboutHeader = exports.FadeIn = void 0;
var react_1 = require("react");
var framer_motion_1 = require("framer-motion");
var react_intersection_observer_1 = require("react-intersection-observer");
var lucide_react_1 = require("lucide-react");
var dataComponents_1 = require("./dataComponents");
var useDeviceDetect_1 = require("@/hooks/useDeviceDetect");
// Efficient fade-in animation for elements
exports.FadeIn = function (_a) {
    var children = _a.children, _b = _a.delay, delay = _b === void 0 ? 0 : _b;
    var _c = react_intersection_observer_1.useInView({
        triggerOnce: true,
        threshold: 0.1
    }), ref = _c[0], inView = _c[1];
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement(framer_motion_1.motion.div, { ref: ref, initial: { opacity: 0, y: isMobile ? 10 : 20 }, animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: isMobile ? 10 : 20 }, transition: { duration: isMobile ? 0.3 : 0.5, delay: isMobile ? delay * 0.05 : delay } }, children));
};
// Clean, modern header with simple animation
exports.AboutHeader = function (_a) {
    var darkMode = _a.darkMode;
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement(framer_motion_1.motion.div, { className: (isMobile ? 'mb-8' : 'mb-12') + " text-center " + (darkMode ? "text-white" : "text-slate-800"), initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 } },
        react_1["default"].createElement("h2", { className: (isMobile ? 'text-3xl' : 'text-4xl sm:text-5xl') + " font-bold mb-4" }, "About Dr. Sadeghi-Niaraki"),
        react_1["default"].createElement("div", { className: "w-24 h-1 bg-blue-500 mx-auto mb-6" }),
        react_1["default"].createElement("p", { className: (isMobile ? 'text-lg' : 'text-xl') + " " + (darkMode ? "text-blue-300" : "text-blue-600") }, "XR, Geo-AI, Urban Analytics, and more")));
};
// Personal info card with backdrop blur for integration with site background
exports.PersonalInfo = function (_a) {
    var darkMode = _a.darkMode;
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement("div", { className: (isMobile ? 'p-4' : 'p-6') + " rounded-xl shadow-md backdrop-blur-sm " + (darkMode ? "bg-slate-800/80" : "bg-white/80") },
        react_1["default"].createElement("div", { className: "flex " + (isMobile ? 'flex-col items-center text-center' : 'items-start space-x-4') + " mb-6" },
            react_1["default"].createElement("div", { className: (isMobile ? 'mb-3' : '') + " p-3 rounded-lg " + (darkMode ? "bg-slate-700" : "bg-slate-100") },
                react_1["default"].createElement(lucide_react_1.BookOpen, { className: darkMode ? "text-blue-300" : "text-blue-600", size: isMobile ? 20 : 24 })),
            react_1["default"].createElement("div", null,
                react_1["default"].createElement("h3", { className: (isMobile ? 'text-lg' : 'text-xl') + " font-bold " + (darkMode ? "text-white" : "text-slate-800") }, "About Dr. Sadeghi-Niaraki"),
                react_1["default"].createElement("p", { className: "mt-1 " + (isMobile ? 'text-sm' : '') + " " + (darkMode ? "text-slate-300" : "text-slate-600") }, "An Iranian scholar and researcher, Associate Professor at Sejong University"))),
        react_1["default"].createElement("div", { className: "grid grid-cols-3 gap-4 " + (isMobile ? 'p-3' : 'p-4') + " rounded-lg " + (darkMode ? "bg-slate-700/80" : "bg-slate-100/80") }, [
            { label: "Publications", value: "100+" },
            { label: "Experience", value: "15+ Years" },
            { label: "Projects", value: "30+" },
        ].map(function (stat, index) { return (react_1["default"].createElement("div", { key: index, className: "text-center" },
            react_1["default"].createElement("div", { className: (isMobile ? 'text-lg' : 'text-xl') + " font-bold " + (darkMode ? "text-blue-300" : "text-blue-600") }, stat.value),
            react_1["default"].createElement("div", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? "text-slate-400" : "text-slate-500") }, stat.label))); }))));
};
// Academic Timeline with cleaner visualization
exports.AcademicTimeline = function (_a) {
    var darkMode = _a.darkMode;
    var _b = react_1.useState(0), expandedItem = _b[0], setExpandedItem = _b[1];
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement("div", { className: "space-y-6" },
        react_1["default"].createElement("div", { className: "flex items-center space-x-3 mb-6" },
            react_1["default"].createElement(lucide_react_1.Calendar, { className: darkMode ? "text-blue-300" : "text-blue-600", size: isMobile ? 20 : 24 }),
            react_1["default"].createElement("h2", { className: (isMobile ? 'text-xl' : 'text-2xl') + " font-bold " + (darkMode ? "text-white" : "text-slate-800") }, "Academic Journey")),
        react_1["default"].createElement("div", { className: "" + (isMobile ? 'space-y-4' : 'grid grid-cols-1 md:grid-cols-2 gap-4') }, dataComponents_1.academicJourney.map(function (item, index) { return (react_1["default"].createElement(exports.FadeIn, { key: index, delay: index * 0.1 },
            react_1["default"].createElement("div", { onClick: function () { return setExpandedItem(expandedItem === index ? null : index); }, className: "cursor-pointer " + (isMobile ? 'p-4' : 'p-5') + " rounded-lg transition-all backdrop-blur-sm " + (darkMode ? "bg-slate-800/80 hover:bg-slate-700/80" : "bg-white/80 hover:bg-slate-50/80") + " shadow-sm border " + (expandedItem === index
                    ? darkMode ? "border-blue-400" : "border-blue-500"
                    : darkMode ? "border-slate-700/50" : "border-slate-200/50") },
                react_1["default"].createElement("div", { className: "flex justify-between items-start" },
                    react_1["default"].createElement("div", { className: "flex space-x-4" },
                        react_1["default"].createElement("div", { className: "mt-1 " + (darkMode ? "text-blue-300" : "text-blue-600") },
                            react_1["default"].createElement(lucide_react_1.GraduationCap, { size: isMobile ? 18 : 20 })),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h3", { className: "font-semibold " + (isMobile ? 'text-base' : 'text-lg') + " " + (darkMode ? "text-white" : "text-slate-800") }, item.title),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : '') + " " + (darkMode ? "text-blue-300" : "text-blue-600") }, item.institution),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? "text-slate-400" : "text-slate-500") }, item.year))),
                    react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "transition-transform " + (expandedItem === index ? "rotate-90" : "") + " \n                  " + (darkMode ? "text-blue-300" : "text-blue-600"), size: isMobile ? 16 : 20 })),
                expandedItem === index && (react_1["default"].createElement(framer_motion_1.motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, transition: { duration: 0.3 }, className: "mt-4 " + (isMobile ? 'p-3' : 'p-4') + " rounded " + (darkMode ? "bg-slate-700/50" : "bg-slate-100") },
                    react_1["default"].createElement("p", { className: (isMobile ? 'text-sm' : '') + " " + (darkMode ? "text-slate-300" : "text-slate-600") }, item.details)))))); }))));
};
// Experience Item with cleaner design
exports.ExperienceItem = function (_a) {
    var exp = _a.exp, index = _a.index, darkMode = _a.darkMode;
    var _b = react_1.useState(false), isExpanded = _b[0], setIsExpanded = _b[1];
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement(exports.FadeIn, { delay: index * 0.1 },
        react_1["default"].createElement("div", { className: "rounded-lg shadow-sm backdrop-blur-sm " + (darkMode ? "bg-slate-800/80" : "bg-white/80") + " border " + (isExpanded
                ? darkMode ? "border-blue-400" : "border-blue-500"
                : darkMode ? "border-slate-700/50" : "border-slate-200/50") },
            react_1["default"].createElement("div", { className: (isMobile ? 'p-4' : 'p-5') + " cursor-pointer", onClick: function () { return setIsExpanded(!isExpanded); } },
                react_1["default"].createElement("div", { className: "flex justify-between items-start" },
                    react_1["default"].createElement("div", null,
                        react_1["default"].createElement("h3", { className: (isMobile ? 'text-base' : 'text-lg') + " font-semibold " + (darkMode ? "text-white" : "text-slate-800") }, exp.position),
                        react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : '') + " " + (darkMode ? "text-blue-300" : "text-blue-600") }, exp.institution),
                        react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? "text-slate-400" : "text-slate-500") }, exp.duration)),
                    react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "transition-transform " + (isExpanded ? "rotate-90" : "") + " \n              " + (darkMode ? "text-blue-300" : "text-blue-600"), size: isMobile ? 16 : 20 })),
                isExpanded && (react_1["default"].createElement(framer_motion_1.motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, transition: { duration: 0.3 }, className: "mt-4 space-y-4" },
                    react_1["default"].createElement("p", { className: (isMobile ? 'text-sm' : '') + " " + (darkMode ? "text-slate-300" : "text-slate-600") }, exp.details),
                    react_1["default"].createElement("div", { className: "space-y-2" },
                        react_1["default"].createElement("h4", { className: "font-semibold " + (darkMode ? "text-blue-300" : "text-blue-600") }, "Key Projects"),
                        react_1["default"].createElement("div", { className: "grid " + (isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2') + " gap-2" }, exp.projects.map(function (project, i) { return (react_1["default"].createElement("div", { key: i, className: (isMobile ? 'p-2' : 'p-3') + " rounded flex items-center space-x-2 " + (darkMode ? "bg-slate-700" : "bg-slate-100") },
                            react_1["default"].createElement(lucide_react_1.Star, { className: darkMode ? "text-blue-300" : "text-blue-600", size: isMobile ? 12 : 14 }),
                            react_1["default"].createElement("span", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? "text-slate-300" : "text-slate-600") }, project))); }))),
                    react_1["default"].createElement("div", { className: "space-y-2" },
                        react_1["default"].createElement("h4", { className: "font-semibold " + (darkMode ? "text-blue-300" : "text-blue-600") }, "Achievements"),
                        react_1["default"].createElement("div", { className: "grid " + (isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2') + " gap-2" }, exp.achievements.map(function (achievement, i) { return (react_1["default"].createElement("div", { key: i, className: (isMobile ? 'p-2' : 'p-3') + " rounded flex items-center space-x-2 " + (darkMode ? "bg-slate-700" : "bg-slate-100") },
                            react_1["default"].createElement(lucide_react_1.ChevronRight, { className: darkMode ? "text-blue-300" : "text-blue-600", size: isMobile ? 12 : 14 }),
                            react_1["default"].createElement("span", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? "text-slate-300" : "text-slate-600") }, achievement))); })))))))));
};
// Award Item with subtle hover effect
exports.AwardItem = function (_a) {
    var award = _a.award, index = _a.index, darkMode = _a.darkMode;
    var _b = react_1.useState(false), isExpanded = _b[0], setIsExpanded = _b[1];
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement(exports.FadeIn, { delay: index * 0.1 },
        react_1["default"].createElement("div", { className: "rounded-lg shadow-sm backdrop-blur-sm " + (darkMode ? "bg-slate-800/80" : "bg-white/80") + " border " + (isExpanded
                ? darkMode ? "border-blue-400" : "border-blue-500"
                : darkMode ? "border-slate-700/50" : "border-slate-200/50") + " transition-all", onClick: function () { return setIsExpanded(!isExpanded); } },
            react_1["default"].createElement("div", { className: (isMobile ? 'p-4' : 'p-5') + " cursor-pointer" },
                react_1["default"].createElement("div", { className: "flex justify-between items-start" },
                    react_1["default"].createElement("div", { className: "flex space-x-4" },
                        react_1["default"].createElement(lucide_react_1.Award, { className: isExpanded
                                ? "text-yellow-400"
                                : darkMode ? "text-blue-300" : "text-blue-600", size: isMobile ? 20 : 24 }),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h3", { className: (isMobile ? 'text-base' : 'text-lg') + " font-semibold " + (darkMode ? "text-white" : "text-slate-800") }, award.award),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : '') + " " + (darkMode ? "text-blue-300" : "text-blue-600") }, award.organization),
                            react_1["default"].createElement("p", { className: (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode ? "text-slate-400" : "text-slate-500") }, award.year))),
                    react_1["default"].createElement(lucide_react_1.ChevronRight, { className: "transition-transform " + (isExpanded ? "rotate-90" : "") + " \n              " + (darkMode ? "text-blue-300" : "text-blue-600"), size: isMobile ? 16 : 20 })),
                isExpanded && (react_1["default"].createElement(framer_motion_1.motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, transition: { duration: 0.3 }, className: "mt-4 pt-4 border-t " + (darkMode ? "border-slate-700/50" : "border-slate-200/50") },
                    react_1["default"].createElement("p", { className: "mb-3 " + (isMobile ? 'text-sm' : '') + " " + (darkMode ? "text-slate-300" : "text-slate-600") }, award.details),
                    react_1["default"].createElement("div", { className: "inline-block px-4 py-2 rounded-full " + (isMobile ? 'text-xs' : 'text-sm') + " " + (darkMode
                            ? "bg-blue-500/20 text-blue-300"
                            : "bg-blue-100 text-blue-700") }, award.impact)))))));
};
// Clean, focused navigation button
exports.NavigationButton = function (_a) {
    var darkMode = _a.darkMode;
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement("div", { className: "flex justify-center mt-10" },
        react_1["default"].createElement("button", { className: (isMobile ? 'px-6 py-2 text-base' : 'px-8 py-3 text-lg') + " rounded-lg font-medium flex items-center space-x-2\n          " + (darkMode
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white") + " shadow-md transition-colors duration-200", onClick: function () { return (window.location.href = "/about"); } },
            react_1["default"].createElement("span", null, "Explore Full Story"),
            react_1["default"].createElement(lucide_react_1.ChevronRight, { size: isMobile ? 16 : 18 }))));
};
// Simple component that shows highlighted location
exports.LocationDisplay = function (_a) {
    var darkMode = _a.darkMode, location = _a.location;
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    return (react_1["default"].createElement("div", { className: "flex items-center space-x-2 " + (darkMode ? "text-slate-400" : "text-slate-500") },
        react_1["default"].createElement(lucide_react_1.MapPin, { size: isMobile ? 14 : 16 }),
        react_1["default"].createElement("span", { className: "" + (isMobile ? 'text-xs' : 'text-sm') }, location)));
};
