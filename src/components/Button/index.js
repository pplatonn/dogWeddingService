"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = Button;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const clsx_1 = require("clsx");
const style_module_css_1 = __importDefault(require("./style.module.css"));
function Button({ isDisabled, onClick, variant, type, className, size, children, }) {
    return ((0, jsx_runtime_1.jsx)(Button, { isDisabled: isDisabled, onClick: onClick, className: (0, clsx_1.clsx)(style_module_css_1.default.button, style_module_css_1.default[`button--${variant}`], style_module_css_1.default[`button--${size}`], className), variant: variant, size: size, type: type, children: children }));
}
//# sourceMappingURL=index.js.map