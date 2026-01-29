import React from 'react';
import { JsonFormsProps } from '../types';
import { JsonFormsNative } from './JsonFormsNative';
import { reactNativeRenderers } from './renderers';

export const JsonFormsReactNative: React.FC<JsonFormsProps> = ({
  schema,
  uischema,
  data,
  onChange,
  readonly = false,
}) => {
  const handleChange = React.useCallback(
    ({ data: newData }: { data: any }) => {
      if (onChange) {
        onChange(newData);
      }
    },
    [onChange]
  );

  return (
    <JsonFormsNative
      schema={schema}
      uischema={uischema}
      data={data}
      renderers={reactNativeRenderers}
      readonly={readonly}
      onChange={handleChange}
    />
  );
};

export * from './renderers';
export default JsonFormsReactNative;
