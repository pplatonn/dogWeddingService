"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Form = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
exports.Form = react_1.default.memo(function Form({ size, onSubmit, children, }) {
    return ((0, jsx_runtime_1.jsx)("form", { size: size, onSubmit: onSubmit, children: children }));
});
//# sourceMappingURL=index.js.map