import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Controller } from 'react-hook-form';
import type { Control, FieldPath, FieldValues, FieldError } from 'react-hook-form';

/**
 * Generic props extending all native TextInput props.
 * TFieldValues is the shape of the form — inferred from the Zod schema.
 */
type Props<TFieldValues extends FieldValues> = TextInputProps & {
  // Connects this field to the parent useForm instance
  control: Control<TFieldValues>;
  // The field key — must match a key in TFieldValues (e.g. 'username', 'password')
  name: FieldPath<TFieldValues>;
  // Label text rendered above the input
  label: string;
  // Validation error from formState.errors — drives red border and error message
  error?: FieldError;
};

/**
 * Reusable controlled text input for React Hook Form + Zod.
 *
 * Validation is handled entirely by the Zod schema passed to useZodForm —
 * this component only renders the result (label, input, error message).
 *
 * All native TextInput props (placeholder, secureTextEntry, returnKeyType, etc.)
 * are forwarded directly via spread.
 */
export function TextInputController<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  error,
  ...inputProps
}: Props<TFieldValues>) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      {/* Controller bridges the uncontrolled TextInput into RHF's form state */}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, error && styles.inputError]}
            value={value}
            onBlur={onBlur} // notifies RHF the field was touched
            onChangeText={onChange} // updates field value on every keystroke
            placeholderTextColor="#94a3b8"
            {...inputProps}
          />
        )}
      />

      {/* Only rendered when the field has a validation error */}
      {error && <Text style={styles.errorText}>{error.message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 20,
  },
  label: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderColor: '#e2e8f0',
    borderRadius: 10,
    borderWidth: 1.5,
    color: '#0f172a',
    fontSize: 16,
    height: 48,
    paddingHorizontal: 14,
  },
  // Applied when error is present — overrides the default border color
  inputError: {
    borderColor: '#ef4444',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 13,
    marginTop: 6,
  },
});
