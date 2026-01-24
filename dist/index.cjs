// JSONForms SDK - index - CommonJS Module
// Version: 1.0.1

"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  JsonForms: () => JsonFormsWeb,
  JsonFormsWeb: () => web_default
});
module.exports = __toCommonJS(index_exports);

// src/web/index.tsx
var import_material_renderers = require("@jsonforms/material-renderers");
var import_react = require("@jsonforms/react");
var import_react2 = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var defaultRenderers = [
  ...import_material_renderers.materialRenderers
];
var defaultCells = [
  ...import_material_renderers.materialCells
];
var JsonFormsWeb = ({
  schema,
  uischema,
  data,
  onChange,
  readonly = false
}) => {
  const handleChange = import_react2.default.useCallback(
    ({ data: newData }) => {
      if (onChange) {
        onChange(newData);
      }
    },
    [onChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_react.JsonForms,
    {
      schema,
      uischema,
      data,
      renderers: defaultRenderers,
      cells: defaultCells,
      readonly,
      onChange: handleChange
    }
  );
};
var web_default = JsonFormsWeb;
