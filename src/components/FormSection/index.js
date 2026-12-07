"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormSection = FormSection;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const Form_1 = require("../Form");
const Input_1 = require("../Input");
const Button_1 = require("../Button");
const react_hook_form_1 = require("react-hook-form");
const formTypes_1 = require("../../types/formTypes");
const ErrorSection_1 = require("../ErrorSection");
const formSchema_1 = require("./formSchema");
const yup_1 = require("@hookform/resolvers/yup");
const size_1 = require("../../sizes/size");
function FormSection() {
    const handleFormSubmit = (0, react_1.useCallback)((data) => {
        console.log(data);
        // loginFetchFn() ...
        // }, [loginFetchFn, weddingFormValues]);
    });
    const canUpdate = true;
    const { register, handleSubmit, formState: { errors }, } = (0, react_hook_form_1.useForm)({
        resolver: (0, yup_1.yupResolver)((0, formSchema_1.useFormSchema)()),
        mode: "onSubmit",
    });
    return ((0, jsx_runtime_1.jsxs)(Form_1.Form, { onSubmit: handleSubmit(handleFormSubmit), children: [(0, jsx_runtime_1.jsx)(Input_1.Input, { id: "firstDogName", name: "firstDogName", ...register("firstDogName"), isDisabled: !canUpdate }), errors.firstDogName && ((0, jsx_runtime_1.jsx)(ErrorSection_1.ErrorSection, { children: errors.firstDogName.message })), (0, jsx_runtime_1.jsx)(Input_1.Input, { id: "secondDogName", name: "secondDogName", ...register("secondDogName"), isDisabled: !canUpdate }), errors.secondDogName && ((0, jsx_runtime_1.jsx)(ErrorSection_1.ErrorSection, { children: errors.secondDogName.message })), (0, jsx_runtime_1.jsx)(Input_1.Input, { id: "weddingDate", name: "weddingDate", ...register("weddingDate"), isDisabled: !canUpdate }), errors.weddingDate && ((0, jsx_runtime_1.jsx)(ErrorSection_1.ErrorSection, { children: errors.weddingDate.message })), (0, jsx_runtime_1.jsx)(Button_1.Button, { type: "submit", size: size_1.Size.MEDIUM, isDisabled: !canUpdate, variant: "primary", children: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C" })] }));
}
//# sourceMappingURL=index.js.map