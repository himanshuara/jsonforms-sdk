import { DispatchRenderer, LayoutProps, UISchemaElement } from '@jsonforms/core';
import { withJsonFormsLayoutProps } from '@jsonforms/react';
import { StyleSheet, Text, View } from 'react-native';

const GroupRendererComponent = ({
  uischema,
  schema,
  path,
  enabled,
  visible,
}: LayoutProps) => {
  if (!visible) {
    return null;
  }

  const groupElement = uischema as UISchemaElement & { elements?: UISchemaElement[]; label?: string };

  return (
    <View style={styles.container}>
      {groupElement.label && (
        <Text style={styles.groupLabel}>{groupElement.label}</Text>
      )}
      <View style={styles.groupContent}>
        {groupElement.elements?.map((element: UISchemaElement, index: number) => (
          <DispatchRenderer
            key={index}
            uischema={element}
            schema={schema}
            path={path}
          />
        ))}
      </View>
    </View>
  );
};

export const GroupRenderer = withJsonFormsLayoutProps(GroupRendererComponent);

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  groupLabel: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  groupContent: {
    paddingLeft: 8,
  },
});
