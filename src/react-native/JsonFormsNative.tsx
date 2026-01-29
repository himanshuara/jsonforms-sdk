import {
  JsonFormsStateProvider,
  DispatchRenderer,
  initCore,
  JsonFormsCore,
  JsonSchema,
  UISchemaElement,
} from '@jsonforms/core';
import React, { useMemo } from 'react';
import { View } from 'react-native';

export interface JsonFormsNativeProps {
  schema: JsonSchema;
  uischema?: UISchemaElement;
  data: any;
  renderers?: any[];
  cells?: any[];
  readonly?: boolean;
  onChange?: (state: Pick<JsonFormsCore, 'data' | 'errors'>) => void;
}

export const JsonFormsNative: React.FC<JsonFormsNativeProps> = ({
  schema,
  uischema,
  data,
  renderers = [],
  cells = [],
  readonly = false,
  onChange,
}) => {
  const core = useMemo(
    () =>
      initCore(schema, uischema, data, {
        renderers,
        cells,
      }),
    [schema, uischema, data, renderers, cells]
  );

  const handleChange = React.useCallback(
    (state: Pick<JsonFormsCore, 'data' | 'errors'>) => {
      if (onChange) {
        onChange(state);
      }
    },
    [onChange]
  );

  return (
    <View>
      <JsonFormsStateProvider
        initState={{ core, readonly, onChange: handleChange }}
      >
        <DispatchRenderer uischema={uischema} schema={schema} path="" />
      </JsonFormsStateProvider>
    </View>
  );
};
