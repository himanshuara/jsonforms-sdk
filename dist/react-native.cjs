// JSONForms SDK - react-native - CommonJS Module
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

// src/react-native/index.tsx
var index_exports = {};
__export(index_exports, {
  CategorizationControl: () => CategorizationControl,
  CheckboxControl: () => CheckboxControl,
  DatePickerControl: () => DatePickerControl,
  GroupControl: () => GroupControl,
  JsonFormsReactNative: () => JsonFormsReactNative,
  LabelControl: () => LabelControl,
  NumberInputControl: () => NumberInputControl,
  RadioGroupControl: () => RadioGroupControl,
  SelectControl: () => SelectControl,
  TextInputControl: () => TextInputControl,
  categorizationTester: () => categorizationTester,
  checkboxTester: () => checkboxTester,
  datePickerTester: () => datePickerTester,
  default: () => index_default,
  groupTester: () => groupTester,
  labelTester: () => labelTester,
  numberInputTester: () => numberInputTester,
  radioGroupTester: () => radioGroupTester,
  reactNativeRenderers: () => reactNativeRenderers,
  selectTester: () => selectTester,
  textInputTester: () => textInputTester
});
module.exports = __toCommonJS(index_exports);
var import_react7 = require("@jsonforms/react");
var import_react8 = __toESM(require("react"), 1);

// src/react-native/renderers/index.ts
var import_core = require("@jsonforms/core");
var import_react6 = require("@jsonforms/react");

// src/react-native/renderers/CategorizationRenderer.tsx
var import_react = require("@jsonforms/react");
var import_react2 = require("react");
var import_react_native = require("react-native");
var import_jsx_runtime = require("react/jsx-runtime");
var CategorizationRendererComponent = ({
  uischema,
  schema,
  path,
  enabled,
  visible,
  renderers = reactNativeRenderers
}) => {
  if (!visible) {
    return null;
  }
  const [activeCategory, setActiveCategory] = (0, import_react2.useState)(0);
  const categorizationElement = uischema;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react_native.View, { style: styles.container, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_react_native.ScrollView,
      {
        horizontal: true,
        showsHorizontalScrollIndicator: false,
        style: styles.tabContainer,
        contentContainerStyle: styles.tabContent,
        children: categorizationElement.elements?.map((category, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          import_react_native.TouchableOpacity,
          {
            style: [
              styles.tab,
              activeCategory === index && styles.tabActive
            ],
            onPress: () => setActiveCategory(index),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_react_native.Text,
              {
                style: [
                  styles.tabText,
                  activeCategory === index && styles.tabTextActive
                ],
                children: category.label
              }
            )
          },
          index
        ))
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react_native.View, { style: styles.content, children: categorizationElement.elements?.[activeCategory] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_react.JsonForms,
      {
        schema,
        uischema: categorizationElement.elements[activeCategory],
        data: {},
        renderers
      }
    ) })
  ] });
};
var CategorizationRenderer = (0, import_react.withJsonFormsLayoutProps)(CategorizationRendererComponent);
var styles = import_react_native.StyleSheet.create({
  container: {
    flex: 1
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    marginBottom: 16
  },
  tabContent: {
    paddingHorizontal: 8
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent"
  },
  tabActive: {
    borderBottomColor: "#2196F3"
  },
  tabText: {
    fontSize: 16,
    color: "#666"
  },
  tabTextActive: {
    color: "#2196F3",
    fontWeight: "600"
  },
  content: {
    flex: 1
  }
});

// src/react-native/renderers/CheckboxRenderer.tsx
var import_react_native2 = require("react-native");
var import_jsx_runtime2 = require("react/jsx-runtime");
var CheckboxRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  enabled,
  visible
}) => {
  if (!visible) {
    return null;
  }
  const isChecked = Boolean(data);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react_native2.View, { style: styles2.container, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      import_react_native2.TouchableOpacity,
      {
        style: styles2.checkboxContainer,
        onPress: () => enabled && handleChange(path, !isChecked),
        disabled: !enabled,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react_native2.View, { style: [styles2.checkbox, isChecked && styles2.checkboxChecked], children: isChecked && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react_native2.Text, { style: styles2.checkmark, children: "\u2713" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react_native2.Text, { style: [styles2.label, !enabled && styles2.disabled], children: [
            label,
            required && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react_native2.Text, { style: styles2.required, children: " *" })
          ] })
        ]
      }
    ),
    errors && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react_native2.Text, { style: styles2.errorText, children: errors })
  ] });
};
var styles2 = import_react_native2.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#2196F3",
    borderRadius: 4,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff"
  },
  checkboxChecked: {
    backgroundColor: "#2196F3"
  },
  checkmark: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  },
  label: {
    fontSize: 16,
    color: "#333",
    flex: 1
  },
  required: {
    color: "#d32f2f"
  },
  disabled: {
    opacity: 0.5
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: 4
  }
});

// src/react-native/renderers/DatePickerRenderer.tsx
var import_react3 = require("react");
var import_react_native3 = require("react-native");
var import_jsx_runtime3 = require("react/jsx-runtime");
var getDateTimePicker = () => {
  try {
    if (typeof import_react_native3.Platform === "undefined" || import_react_native3.Platform.OS === "web") {
      return null;
    }
    return require("@react-native-community/datetimepicker")?.default || null;
  } catch {
    return null;
  }
};
var DatePickerRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  enabled,
  visible
}) => {
  if (!visible) {
    return null;
  }
  const [showPicker, setShowPicker] = (0, import_react3.useState)(false);
  const date = data ? new Date(data) : /* @__PURE__ */ new Date();
  const formatDate = (date2) => {
    return date2.toLocaleDateString();
  };
  const handleDateChange = (event, selectedDate) => {
    if (import_react_native3.Platform.OS === "android") {
      setShowPicker(false);
    }
    if (selectedDate) {
      handleChange(path, selectedDate.toISOString());
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react_native3.View, { style: styles3.container, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react_native3.Text, { style: styles3.label, children: [
      label,
      required && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react_native3.Text, { style: styles3.required, children: " *" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_react_native3.TouchableOpacity,
      {
        style: [styles3.dateButton, errors ? styles3.dateButtonError : null, !enabled && styles3.disabled],
        onPress: () => enabled && setShowPicker(true),
        disabled: !enabled,
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react_native3.Text, { style: [styles3.dateButtonText, !enabled && styles3.disabledText], children: data ? formatDate(new Date(data)) : "Select date" })
      }
    ),
    errors && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react_native3.Text, { style: styles3.errorText, children: errors }),
    showPicker && (() => {
      const DateTimePicker = getDateTimePicker();
      if (!DateTimePicker) {
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react_native3.Text, { style: styles3.errorText, children: "Please install @react-native-community/datetimepicker for date picker support" });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        DateTimePicker,
        {
          value: date,
          mode: "date",
          display: import_react_native3.Platform.OS === "ios" ? "spinner" : "default",
          onChange: handleDateChange,
          disabled: !enabled
        }
      );
    })()
  ] });
};
var styles3 = import_react_native3.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333"
  },
  required: {
    color: "#d32f2f"
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 12,
    backgroundColor: "#fff"
  },
  dateButtonError: {
    borderColor: "#d32f2f"
  },
  dateButtonText: {
    fontSize: 16,
    color: "#333"
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: "#f5f5f5"
  },
  disabledText: {
    color: "#999"
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: 4
  }
});

// src/react-native/renderers/GroupRenderer.tsx
var import_react4 = require("@jsonforms/react");
var import_react_native4 = require("react-native");
var import_jsx_runtime4 = require("react/jsx-runtime");
var GroupRendererComponent = ({
  uischema,
  schema,
  path,
  enabled,
  visible,
  renderers = reactNativeRenderers
}) => {
  if (!visible) {
    return null;
  }
  const groupElement = uischema;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_react_native4.View, { style: styles4.container, children: [
    groupElement.label && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react_native4.Text, { style: styles4.groupLabel, children: groupElement.label }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react_native4.View, { style: styles4.groupContent, children: groupElement.elements?.map((element, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      import_react4.JsonForms,
      {
        schema,
        uischema: element,
        data: {},
        renderers
      },
      index
    )) })
  ] });
};
var GroupRenderer = (0, import_react4.withJsonFormsLayoutProps)(GroupRendererComponent);
var styles4 = import_react_native4.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  groupLabel: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#333"
  },
  groupContent: {
    paddingLeft: 8
  }
});

// src/react-native/renderers/LabelRenderer.tsx
var import_react_native5 = require("react-native");
var import_jsx_runtime5 = require("react/jsx-runtime");
var LabelRenderer = ({ uischema, path }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react_native5.View, { style: styles5.container, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react_native5.Text, { style: styles5.label, children: uischema.text }) });
};
var styles5 = import_react_native5.StyleSheet.create({
  container: {
    marginBottom: 8,
    marginTop: 8
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333"
  }
});

// src/react-native/renderers/NumberInputRenderer.tsx
var import_react_native6 = require("react-native");
var import_jsx_runtime6 = require("react/jsx-runtime");
var NumberInputRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  schema,
  enabled,
  visible
}) => {
  if (!visible) {
    return null;
  }
  const handleNumberChange = (text) => {
    if (text === "") {
      handleChange(path, void 0);
      return;
    }
    const num = parseFloat(text);
    if (!isNaN(num)) {
      handleChange(path, num);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_react_native6.View, { style: styles6.container, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_react_native6.Text, { style: styles6.label, children: [
      label,
      required && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react_native6.Text, { style: styles6.required, children: " *" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      import_react_native6.TextInput,
      {
        style: [styles6.input, errors ? styles6.inputError : null],
        value: data !== void 0 && data !== null ? String(data) : "",
        onChangeText: handleNumberChange,
        placeholder: schema.description || "",
        editable: enabled,
        keyboardType: "numeric"
      }
    ),
    errors && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react_native6.Text, { style: styles6.errorText, children: errors })
  ] });
};
var styles6 = import_react_native6.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333"
  },
  required: {
    color: "#d32f2f"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff"
  },
  inputError: {
    borderColor: "#d32f2f"
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: 4
  }
});

// src/react-native/renderers/RadioGroupRenderer.tsx
var import_react_native7 = require("react-native");
var import_jsx_runtime7 = require("react/jsx-runtime");
var RadioGroupRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  schema,
  enabled,
  visible
}) => {
  if (!visible) {
    return null;
  }
  const options = schema.enum || [];
  const optionLabels = schema.enumNames || options.map(String);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_react_native7.View, { style: styles7.container, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_react_native7.Text, { style: styles7.label, children: [
      label,
      required && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react_native7.Text, { style: styles7.required, children: " *" })
    ] }),
    options.map((option, index) => {
      const isSelected = data === option;
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        import_react_native7.TouchableOpacity,
        {
          style: styles7.radioOption,
          onPress: () => enabled && handleChange(path, option),
          disabled: !enabled,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react_native7.View, { style: styles7.radioCircle, children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react_native7.View, { style: styles7.radioSelected }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react_native7.Text, { style: [styles7.radioLabel, !enabled && styles7.disabled], children: optionLabels[index] })
          ]
        },
        index
      );
    }),
    errors && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react_native7.Text, { style: styles7.errorText, children: errors })
  ] });
};
var styles7 = import_react_native7.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333"
  },
  required: {
    color: "#d32f2f"
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#2196F3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#2196F3"
  },
  radioLabel: {
    fontSize: 16,
    color: "#333"
  },
  disabled: {
    opacity: 0.5
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: 4
  }
});

// src/react-native/renderers/SelectRenderer.tsx
var import_react5 = require("react");
var import_react_native8 = require("react-native");
var import_jsx_runtime8 = require("react/jsx-runtime");
var SelectRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  schema,
  enabled,
  visible
}) => {
  if (!visible) {
    return null;
  }
  const [modalVisible, setModalVisible] = (0, import_react5.useState)(false);
  const options = schema.enum || [];
  const optionLabels = schema.enumNames || options.map(String);
  const selectedIndex = options.findIndex((opt) => opt === data);
  const selectedLabel = selectedIndex >= 0 ? optionLabels[selectedIndex] : "Select...";
  const handleSelect = (option) => {
    handleChange(path, option);
    setModalVisible(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_react_native8.View, { style: styles8.container, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_react_native8.Text, { style: styles8.label, children: [
      label,
      required && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: styles8.required, children: " *" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      import_react_native8.TouchableOpacity,
      {
        style: [styles8.selectButton, errors ? styles8.selectButtonError : null, !enabled && styles8.disabled],
        onPress: () => enabled && setModalVisible(true),
        disabled: !enabled,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: [styles8.selectButtonText, !enabled && styles8.disabledText], children: selectedLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: styles8.arrow, children: "\u25BC" })
        ]
      }
    ),
    errors && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: styles8.errorText, children: errors }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      import_react_native8.Modal,
      {
        visible: modalVisible,
        transparent: true,
        animationType: "slide",
        onRequestClose: () => setModalVisible(false),
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.View, { style: styles8.modalOverlay, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_react_native8.View, { style: styles8.modalContent, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_react_native8.View, { style: styles8.modalHeader, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: styles8.modalTitle, children: label }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.TouchableOpacity, { onPress: () => setModalVisible(false), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: styles8.modalClose, children: "\u2715" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            import_react_native8.FlatList,
            {
              data: options,
              keyExtractor: (item, index) => String(index),
              renderItem: ({ item, index }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                import_react_native8.TouchableOpacity,
                {
                  style: [
                    styles8.optionItem,
                    data === item && styles8.optionItemSelected
                  ],
                  onPress: () => handleSelect(item),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: [
                      styles8.optionText,
                      data === item && styles8.optionTextSelected
                    ], children: optionLabels[index] }),
                    data === item && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_native8.Text, { style: styles8.checkmark, children: "\u2713" })
                  ]
                }
              )
            }
          )
        ] }) })
      }
    )
  ] });
};
var styles8 = import_react_native8.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333"
  },
  required: {
    color: "#d32f2f"
  },
  selectButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 12,
    backgroundColor: "#fff"
  },
  selectButtonError: {
    borderColor: "#d32f2f"
  },
  selectButtonText: {
    fontSize: 16,
    color: "#333",
    flex: 1
  },
  arrow: {
    fontSize: 12,
    color: "#666"
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: "#f5f5f5"
  },
  disabledText: {
    color: "#999"
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: 4
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end"
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "70%"
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333"
  },
  modalClose: {
    fontSize: 24,
    color: "#666"
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  optionItemSelected: {
    backgroundColor: "#f0f7ff"
  },
  optionText: {
    fontSize: 16,
    color: "#333"
  },
  optionTextSelected: {
    color: "#2196F3",
    fontWeight: "600"
  },
  checkmark: {
    fontSize: 18,
    color: "#2196F3"
  }
});

// src/react-native/renderers/TextInputRenderer.tsx
var import_react_native9 = require("react-native");
var import_jsx_runtime9 = require("react/jsx-runtime");
var TextInputRenderer = ({
  data,
  handleChange,
  path,
  label,
  required,
  errors,
  schema,
  enabled,
  visible
}) => {
  if (!visible) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_react_native9.View, { style: styles9.container, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_react_native9.Text, { style: styles9.label, children: [
      label,
      required && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react_native9.Text, { style: styles9.required, children: " *" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      import_react_native9.TextInput,
      {
        style: [styles9.input, errors ? styles9.inputError : null],
        value: data || "",
        onChangeText: (text) => handleChange(path, text),
        placeholder: schema.description || "",
        editable: enabled,
        autoCapitalize: "none",
        autoCorrect: false
      }
    ),
    errors && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react_native9.Text, { style: styles9.errorText, children: errors })
  ] });
};
var styles9 = import_react_native9.StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333"
  },
  required: {
    color: "#d32f2f"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff"
  },
  inputError: {
    borderColor: "#d32f2f"
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 12,
    marginTop: 4
  }
});

// src/react-native/renderers/index.ts
var textInputTester = (0, import_core.rankWith)(1, (0, import_core.scopeEndsWith)("text"));
var TextInputControl = (0, import_react6.withJsonFormsControlProps)(TextInputRenderer);
var numberInputTester = (0, import_core.rankWith)(1, (0, import_core.scopeEndsWith)("number"));
var NumberInputControl = (0, import_react6.withJsonFormsControlProps)(NumberInputRenderer);
var radioGroupTester = (0, import_core.rankWith)(2, (0, import_core.scopeEndsWith)("radio"));
var RadioGroupControl = (0, import_react6.withJsonFormsControlProps)(RadioGroupRenderer);
var checkboxTester = (0, import_core.rankWith)(2, (0, import_core.scopeEndsWith)("checkbox"));
var CheckboxControl = (0, import_react6.withJsonFormsControlProps)(CheckboxRenderer);
var selectTester = (0, import_core.rankWith)(2, (0, import_core.scopeEndsWith)("select"));
var SelectControl = (0, import_react6.withJsonFormsControlProps)(SelectRenderer);
var datePickerTester = (0, import_core.rankWith)(2, (0, import_core.scopeEndsWith)("date"));
var DatePickerControl = (0, import_react6.withJsonFormsControlProps)(DatePickerRenderer);
var labelTester = (0, import_core.rankWith)(1, (uischema) => uischema.type === "Label");
var LabelControl = LabelRenderer;
var groupTester = (0, import_core.rankWith)(1, (uischema) => uischema.type === "Group");
var GroupControl = GroupRenderer;
var categorizationTester = (0, import_core.rankWith)(1, (uischema) => uischema.type === "Categorization");
var CategorizationControl = CategorizationRenderer;
var reactNativeRenderers = [
  { tester: textInputTester, renderer: TextInputControl },
  { tester: numberInputTester, renderer: NumberInputControl },
  { tester: radioGroupTester, renderer: RadioGroupControl },
  { tester: checkboxTester, renderer: CheckboxControl },
  { tester: selectTester, renderer: SelectControl },
  { tester: datePickerTester, renderer: DatePickerControl },
  { tester: labelTester, renderer: LabelControl },
  { tester: groupTester, renderer: GroupControl },
  { tester: categorizationTester, renderer: CategorizationControl }
];

// src/react-native/index.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var JsonFormsReactNative = ({
  schema,
  uischema,
  data,
  onChange,
  readonly = false
}) => {
  const handleChange = import_react8.default.useCallback(
    ({ data: newData }) => {
      if (onChange) {
        onChange(newData);
      }
    },
    [onChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    import_react7.JsonForms,
    {
      schema,
      uischema,
      data,
      renderers: reactNativeRenderers,
      readonly,
      onChange: handleChange
    }
  );
};
var index_default = JsonFormsReactNative;
