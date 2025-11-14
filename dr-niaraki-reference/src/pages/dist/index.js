"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
var react_1 = require("react");
var dynamic_1 = require("next/dynamic");
var useLoadingStates_1 = require("@/hooks/useLoadingStates");
var textSystem_1 = require("../theme/textSystem");
var useDeviceDetect_1 = require("../hooks/useDeviceDetect");
// Import loading screen normally since we need it immediately
var LoadingScreen_1 = require("@/components/ui/LoadingScreen");
// Component for loading states
var ComponentLoader = function (_a) {
    var children = _a.children;
    return (react_1["default"].createElement("div", { className: "min-h-[200px] flex items-center justify-center" }, children));
};
// Dynamic imports with fallbacks
var AdvancedBackground = dynamic_1["default"](function () { return Promise.resolve().then(function () { return require("../components/global/AdvancedBackground"); }); }, {
    ssr: false,
    loading: function () { return react_1["default"].createElement("div", { className: "fixed inset-0 bg-black" }); }
});
var MobileBackground = dynamic_1["default"](function () { return Promise.resolve().then(function () { return require("../components/global/MobileBackground"); }); }, {
    ssr: false,
    loading: function () { return react_1["default"].createElement("div", { className: "fixed inset-0 bg-black" }); }
});
var RotatingAtomCursor = dynamic_1["default"](function () { return Promise.resolve().then(function () { return require("../components/global/RotatingAtomCursor"); }); }, {
    ssr: false,
    loading: function () { return null; }
});
// Regular imports for above-the-fold content
var MainContent_1 = require("../components/index/MainContent");
// Lazy load below-the-fold content
var About = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/About"); }); });
var Research = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/Research"); }); });
var Publications = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/Publications"); }); });
var TeachingExperience = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/TeachingExperience"); }); });
var EditorialPeerReview = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/EditorialPeerReview"); }); });
var StatisticsTestimonials = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/StatisticsTestimonials"); }); });
var Contact = react_1.lazy(function () { return Promise.resolve().then(function () { return require("../components/index/Contact"); }); });
function Home() {
    // State management
    var _a = react_1.useState(true), darkMode = _a[0], setDarkMode = _a[1];
    var isMobile = useDeviceDetect_1["default"]().isMobile;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    var _b = useLoadingStates_1.useLoadingStates(isMobile), isContentLoaded = _b.isContentLoaded, loadingProgress = _b.loadingProgress, isFirstVisit = _b.isFirstVisit;
    var _c = react_1.useState(false), imageHovered = _c[0], setImageHovered = _c[1];
    var _d = react_1.useState(false), menuOpen = _d[0], setMenuOpen = _d[1];
    var _e = react_1.useState(0), activeSection = _e[0], setActiveSection = _e[1];
    var _f = react_1.useState({
        about: false,
        research: false,
        publications: false,
        teaching: false,
        editorial: false,
        statistics: false,
        contact: false
    }), visibleSections = _f[0], setVisibleSections = _f[1];
    // Setup intersection observer for lazy loading sections
    react_1.useEffect(function () {
        var observerOptions = {
            root: null,
            rootMargin: "100px",
            threshold: 0.1
        };
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var id = entry.target.id;
                if (entry.isIntersecting) {
                    setVisibleSections(function (prev) {
                        var _a;
                        return (__assign(__assign({}, prev), (_a = {}, _a[id] = true, _a)));
                    });
                }
            });
        }, observerOptions);
        // Observe all section containers
        var sections = document.querySelectorAll("div[id]");
        sections.forEach(function (section) { return sectionObserver.observe(section); });
        return function () {
            sections.forEach(function (section) { return sectionObserver.unobserve(section); });
        };
    }, [isContentLoaded]);
    var handleHoverEffects = react_1.useCallback(function (e) {
        var target = e.target;
        var isInteractive = target.closest('a, button, [role="button"]');
        if (e.type === "mouseenter" && isInteractive) {
            document.body.classList.add("hovering");
        }
        else if (e.type === "mouseleave" && isInteractive) {
            document.body.classList.remove("hovering");
        }
    }, []);
    react_1.useEffect(function () {
        // Use event delegation instead of attaching to each element
        document.body.addEventListener("mouseenter", handleHoverEffects, true);
        document.body.addEventListener("mouseleave", handleHoverEffects, true);
        return function () {
            document.body.removeEventListener("mouseenter", handleHoverEffects, true);
            document.body.removeEventListener("mouseleave", handleHoverEffects, true);
        };
    }, [handleHoverEffects]);
    return (react_1["default"].createElement("div", { className: "relative min-h-screen overflow-x-hidden transition-colors duration-300 " + (darkMode ? "text-white" : "text-gray-800") },
        !isContentLoaded && react_1["default"].createElement(LoadingScreen_1["default"], { progress: loadingProgress }),
        isMobile ? (react_1["default"].createElement(MobileBackground, { theme: darkMode ? "dark" : "light" })) : (react_1["default"].createElement(AdvancedBackground, { theme: darkMode ? "dark" : "light" })),
        react_1["default"].createElement("div", null,
            react_1["default"].createElement(MainContent_1["default"], { isLoaded: isContentLoaded, darkMode: darkMode, textSystem: textSystem_1["default"], setDarkMode: setDarkMode, imageHovered: imageHovered, setImageHovered: setImageHovered, menuOpen: menuOpen, setMenuOpen: setMenuOpen, activeSection: activeSection, setActiveSection: setActiveSection })),
        react_1["default"].createElement("div", { id: "about" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading About...") }, visibleSections.about && react_1["default"].createElement(About, { darkMode: darkMode }))),
        react_1["default"].createElement("div", { id: "research" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading Research...") }, visibleSections.research && react_1["default"].createElement(Research, { darkMode: darkMode }))),
        react_1["default"].createElement("div", { id: "publications" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading Publications...") }, visibleSections.publications && react_1["default"].createElement(Publications, { darkMode: darkMode }))),
        react_1["default"].createElement("div", { id: "teaching-experience" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading Teaching Experience...") }, visibleSections.teaching && react_1["default"].createElement(TeachingExperience, { darkMode: darkMode }))),
        react_1["default"].createElement("div", { id: "editorial-peer-review" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading Editorial & Peer Review...") }, visibleSections.editorial &&
                react_1["default"].createElement(EditorialPeerReview, { darkMode: darkMode }))),
        react_1["default"].createElement("div", { id: "statistics-testimonials" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading Statistics & Testimonials...") }, visibleSections.statistics &&
                react_1["default"].createElement(StatisticsTestimonials, { darkMode: darkMode }))),
        react_1["default"].createElement("div", { id: "contact" },
            react_1["default"].createElement(react_1.Suspense, { fallback: react_1["default"].createElement(ComponentLoader, null, "Loading Contact...") }, visibleSections.contact && react_1["default"].createElement(Contact, { darkMode: darkMode }))),
        !isMobile && react_1["default"].createElement(RotatingAtomCursor, null)));
}
exports["default"] = Home;
