// JSONForms SDK - index - ESM Module
// Version: 1.0.1


// src/web/index.tsx
import {
  materialCells,
  materialRenderers
} from "@jsonforms/material-renderers";
import { JsonForms } from "@jsonforms/react";
import React from "react";
import { jsx } from "react/jsx-runtime";
var defaultRenderers = [
  ...materialRenderers
];
var defaultCells = [
  ...materialCells
];
var JsonFormsWeb = ({
  schema,
  uischema,
  data,
  onChange,
  readonly = false
}) => {
  const handleChange = React.useCallback(
    ({ data: newData }) => {
      if (onChange) {
        onChange(newData);
      }
    },
    [onChange]
  );
  return /* @__PURE__ */ jsx(
    JsonForms,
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
export {
  JsonFormsWeb as JsonForms,
  web_default as JsonFormsWeb
};
