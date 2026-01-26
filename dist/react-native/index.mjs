// JSONForms SDK - react-native - ESM Module
// Version: 1.0.1

var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// src/react-native/index.tsx
import { JsonForms as JsonForms3 } from "@jsonforms/react";
import React2 from "react";

// src/react-native/renderers/index.ts
import { rankWith, scopeEndsWith } from "@jsonforms/core";
import { withJsonFormsControlProps } from "@jsonforms/react";

// src/react-native/renderers/CategorizationRenderer.tsx
import { JsonForms, withJsonFormsLayoutProps } from "@jsonforms/react";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { jsx, jsxs } from "react/jsx-runtime";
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
  const [activeCategory, setActiveCategory] = useState(0);
  const categorizationElement = uischema;
  return /* @__PURE__ */ jsxs(View, { style: styles.container, children: [
    /* @__PURE__ */ jsx(
      ScrollView,
      {
        horizontal: true,
        showsHorizontalScrollIndicator: false,
        style: styles.tabContainer,
        contentContainerStyle: styles.tabContent,
        children: categorizationElement.elements?.map((category, index) => /* @__PURE__ */ jsx(
          TouchableOpacity,
          {
            style: [
              styles.tab,
              activeCategory === index && styles.tabActive
            ],
            onPress: () => setActiveCategory(index),
            children: /* @__PURE__ */ jsx(
              Text,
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
    /* @__PURE__ */ jsx(View, { style: styles.content, children: categorizationElement.elements?.[activeCategory] && /* @__PURE__ */ jsx(
      JsonForms,
      {
        schema,
        uischema: categorizationElement.elements[activeCategory],
        data: {},
        renderers
      }
    ) })
  ] });
};
var CategorizationRenderer = withJsonFormsLayoutProps(CategorizationRendererComponent);
var styles = StyleSheet.create({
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
import { View as View2, Text as Text2, TouchableOpacity as TouchableOpacity2, StyleSheet as StyleSheet2 } from "react-native";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs2(View2, { style: styles2.container, children: [
    /* @__PURE__ */ jsxs2(
      TouchableOpacity2,
      {
        style: styles2.checkboxContainer,
        onPress: () => enabled && handleChange(path, !isChecked),
        disabled: !enabled,
        children: [
          /* @__PURE__ */ jsx2(View2, { style: [styles2.checkbox, isChecked && styles2.checkboxChecked], children: isChecked && /* @__PURE__ */ jsx2(Text2, { style: styles2.checkmark, children: "\u2713" }) }),
          /* @__PURE__ */ jsxs2(Text2, { style: [styles2.label, !enabled && styles2.disabled], children: [
            label,
            required && /* @__PURE__ */ jsx2(Text2, { style: styles2.required, children: " *" })
          ] })
        ]
      }
    ),
    errors && /* @__PURE__ */ jsx2(Text2, { style: styles2.errorText, children: errors })
  ] });
};
var styles2 = StyleSheet2.create({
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
import { useState as useState2 } from "react";
import { View as View3, Text as Text3, TouchableOpacity as TouchableOpacity3, Platform, StyleSheet as StyleSheet3 } from "react-native";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var getDateTimePicker = () => {
  try {
    if (typeof Platform === "undefined" || Platform.OS === "web") {
      return null;
    }
    return __require("@react-native-community/datetimepicker")?.default || null;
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
  const [showPicker, setShowPicker] = useState2(false);
  const date = data ? new Date(data) : /* @__PURE__ */ new Date();
  const formatDate = (date2) => {
    return date2.toLocaleDateString();
  };
  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (selectedDate) {
      handleChange(path, selectedDate.toISOString());
    }
  };
  return /* @__PURE__ */ jsxs3(View3, { style: styles3.container, children: [
    label && /* @__PURE__ */ jsxs3(Text3, { style: styles3.label, children: [
      label,
      required && /* @__PURE__ */ jsx3(Text3, { style: styles3.required, children: " *" })
    ] }),
    /* @__PURE__ */ jsx3(
      TouchableOpacity3,
      {
        style: [styles3.dateButton, errors ? styles3.dateButtonError : null, !enabled && styles3.disabled],
        onPress: () => enabled && setShowPicker(true),
        disabled: !enabled,
        children: /* @__PURE__ */ jsx3(Text3, { style: [styles3.dateButtonText, !enabled && styles3.disabledText], children: data ? formatDate(new Date(data)) : "Select date" })
      }
    ),
    errors && /* @__PURE__ */ jsx3(Text3, { style: styles3.errorText, children: errors }),
    showPicker && (() => {
      const DateTimePicker = getDateTimePicker();
      if (!DateTimePicker) {
        return /* @__PURE__ */ jsx3(Text3, { style: styles3.errorText, children: "Please install @react-native-community/datetimepicker for date picker support" });
      }
      return /* @__PURE__ */ jsx3(
        DateTimePicker,
        {
          value: date,
          mode: "date",
          display: Platform.OS === "ios" ? "spinner" : "default",
          onChange: handleDateChange,
          disabled: !enabled
        }
      );
    })()
  ] });
};
var styles3 = StyleSheet3.create({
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
import { JsonForms as JsonForms2, withJsonFormsLayoutProps as withJsonFormsLayoutProps2 } from "@jsonforms/react";
import { StyleSheet as StyleSheet4, Text as Text4, View as View4 } from "react-native";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs4(View4, { style: styles4.container, children: [
    groupElement.label && /* @__PURE__ */ jsx4(Text4, { style: styles4.groupLabel, children: groupElement.label }),
    /* @__PURE__ */ jsx4(View4, { style: styles4.groupContent, children: groupElement.elements?.map((element, index) => /* @__PURE__ */ jsx4(
      JsonForms2,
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
var GroupRenderer = withJsonFormsLayoutProps2(GroupRendererComponent);
var styles4 = StyleSheet4.create({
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
import { View as View5, Text as Text5, StyleSheet as StyleSheet5 } from "react-native";
import { jsx as jsx5 } from "react/jsx-runtime";
var LabelRenderer = ({ uischema, path }) => {
  return /* @__PURE__ */ jsx5(View5, { style: styles5.container, children: /* @__PURE__ */ jsx5(Text5, { style: styles5.label, children: uischema.text }) });
};
var styles5 = StyleSheet5.create({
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
import { View as View6, TextInput, Text as Text6, StyleSheet as StyleSheet6 } from "react-native";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs5(View6, { style: styles6.container, children: [
    label && /* @__PURE__ */ jsxs5(Text6, { style: styles6.label, children: [
      label,
      required && /* @__PURE__ */ jsx6(Text6, { style: styles6.required, children: " *" })
    ] }),
    /* @__PURE__ */ jsx6(
      TextInput,
      {
        style: [styles6.input, errors ? styles6.inputError : null],
        value: data !== void 0 && data !== null ? String(data) : "",
        onChangeText: handleNumberChange,
        placeholder: schema.description || "",
        editable: enabled,
        keyboardType: "numeric"
      }
    ),
    errors && /* @__PURE__ */ jsx6(Text6, { style: styles6.errorText, children: errors })
  ] });
};
var styles6 = StyleSheet6.create({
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
import { View as View7, Text as Text7, TouchableOpacity as TouchableOpacity4, StyleSheet as StyleSheet7 } from "react-native";
import { jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs6(View7, { style: styles7.container, children: [
    label && /* @__PURE__ */ jsxs6(Text7, { style: styles7.label, children: [
      label,
      required && /* @__PURE__ */ jsx7(Text7, { style: styles7.required, children: " *" })
    ] }),
    options.map((option, index) => {
      const isSelected = data === option;
      return /* @__PURE__ */ jsxs6(
        TouchableOpacity4,
        {
          style: styles7.radioOption,
          onPress: () => enabled && handleChange(path, option),
          disabled: !enabled,
          children: [
            /* @__PURE__ */ jsx7(View7, { style: styles7.radioCircle, children: isSelected && /* @__PURE__ */ jsx7(View7, { style: styles7.radioSelected }) }),
            /* @__PURE__ */ jsx7(Text7, { style: [styles7.radioLabel, !enabled && styles7.disabled], children: optionLabels[index] })
          ]
        },
        index
      );
    }),
    errors && /* @__PURE__ */ jsx7(Text7, { style: styles7.errorText, children: errors })
  ] });
};
var styles7 = StyleSheet7.create({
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
import { useState as useState3 } from "react";
import { View as View8, Text as Text8, TouchableOpacity as TouchableOpacity5, Modal, FlatList, StyleSheet as StyleSheet8 } from "react-native";
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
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
  const [modalVisible, setModalVisible] = useState3(false);
  const options = schema.enum || [];
  const optionLabels = schema.enumNames || options.map(String);
  const selectedIndex = options.findIndex((opt) => opt === data);
  const selectedLabel = selectedIndex >= 0 ? optionLabels[selectedIndex] : "Select...";
  const handleSelect = (option) => {
    handleChange(path, option);
    setModalVisible(false);
  };
  return /* @__PURE__ */ jsxs7(View8, { style: styles8.container, children: [
    label && /* @__PURE__ */ jsxs7(Text8, { style: styles8.label, children: [
      label,
      required && /* @__PURE__ */ jsx8(Text8, { style: styles8.required, children: " *" })
    ] }),
    /* @__PURE__ */ jsxs7(
      TouchableOpacity5,
      {
        style: [styles8.selectButton, errors ? styles8.selectButtonError : null, !enabled && styles8.disabled],
        onPress: () => enabled && setModalVisible(true),
        disabled: !enabled,
        children: [
          /* @__PURE__ */ jsx8(Text8, { style: [styles8.selectButtonText, !enabled && styles8.disabledText], children: selectedLabel }),
          /* @__PURE__ */ jsx8(Text8, { style: styles8.arrow, children: "\u25BC" })
        ]
      }
    ),
    errors && /* @__PURE__ */ jsx8(Text8, { style: styles8.errorText, children: errors }),
    /* @__PURE__ */ jsx8(
      Modal,
      {
        visible: modalVisible,
        transparent: true,
        animationType: "slide",
        onRequestClose: () => setModalVisible(false),
        children: /* @__PURE__ */ jsx8(View8, { style: styles8.modalOverlay, children: /* @__PURE__ */ jsxs7(View8, { style: styles8.modalContent, children: [
          /* @__PURE__ */ jsxs7(View8, { style: styles8.modalHeader, children: [
            /* @__PURE__ */ jsx8(Text8, { style: styles8.modalTitle, children: label }),
            /* @__PURE__ */ jsx8(TouchableOpacity5, { onPress: () => setModalVisible(false), children: /* @__PURE__ */ jsx8(Text8, { style: styles8.modalClose, children: "\u2715" }) })
          ] }),
          /* @__PURE__ */ jsx8(
            FlatList,
            {
              data: options,
              keyExtractor: (item, index) => String(index),
              renderItem: ({ item, index }) => /* @__PURE__ */ jsxs7(
                TouchableOpacity5,
                {
                  style: [
                    styles8.optionItem,
                    data === item && styles8.optionItemSelected
                  ],
                  onPress: () => handleSelect(item),
                  children: [
                    /* @__PURE__ */ jsx8(Text8, { style: [
                      styles8.optionText,
                      data === item && styles8.optionTextSelected
                    ], children: optionLabels[index] }),
                    data === item && /* @__PURE__ */ jsx8(Text8, { style: styles8.checkmark, children: "\u2713" })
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
var styles8 = StyleSheet8.create({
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
import { View as View9, TextInput as TextInput2, Text as Text9, StyleSheet as StyleSheet9 } from "react-native";
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs8(View9, { style: styles9.container, children: [
    label && /* @__PURE__ */ jsxs8(Text9, { style: styles9.label, children: [
      label,
      required && /* @__PURE__ */ jsx9(Text9, { style: styles9.required, children: " *" })
    ] }),
    /* @__PURE__ */ jsx9(
      TextInput2,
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
    errors && /* @__PURE__ */ jsx9(Text9, { style: styles9.errorText, children: errors })
  ] });
};
var styles9 = StyleSheet9.create({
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
var textInputTester = rankWith(1, scopeEndsWith("text"));
var TextInputControl = withJsonFormsControlProps(TextInputRenderer);
var numberInputTester = rankWith(1, scopeEndsWith("number"));
var NumberInputControl = withJsonFormsControlProps(NumberInputRenderer);
var radioGroupTester = rankWith(2, scopeEndsWith("radio"));
var RadioGroupControl = withJsonFormsControlProps(RadioGroupRenderer);
var checkboxTester = rankWith(2, scopeEndsWith("checkbox"));
var CheckboxControl = withJsonFormsControlProps(CheckboxRenderer);
var selectTester = rankWith(2, scopeEndsWith("select"));
var SelectControl = withJsonFormsControlProps(SelectRenderer);
var datePickerTester = rankWith(2, scopeEndsWith("date"));
var DatePickerControl = withJsonFormsControlProps(DatePickerRenderer);
var labelTester = rankWith(1, (uischema) => uischema.type === "Label");
var LabelControl = LabelRenderer;
var groupTester = rankWith(1, (uischema) => uischema.type === "Group");
var GroupControl = GroupRenderer;
var categorizationTester = rankWith(1, (uischema) => uischema.type === "Categorization");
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
import { jsx as jsx10 } from "react/jsx-runtime";
var JsonFormsReactNative = ({
  schema,
  uischema,
  data,
  onChange,
  readonly = false
}) => {
  const handleChange = React2.useCallback(
    ({ data: newData }) => {
      if (onChange) {
        onChange(newData);
      }
    },
    [onChange]
  );
  return /* @__PURE__ */ jsx10(
    JsonForms3,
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
export {
  CategorizationControl,
  CheckboxControl,
  DatePickerControl,
  GroupControl,
  JsonFormsReactNative,
  LabelControl,
  NumberInputControl,
  RadioGroupControl,
  SelectControl,
  TextInputControl,
  categorizationTester,
  checkboxTester,
  datePickerTester,
  index_default as default,
  groupTester,
  labelTester,
  numberInputTester,
  radioGroupTester,
  reactNativeRenderers,
  selectTester,
  textInputTester
};
