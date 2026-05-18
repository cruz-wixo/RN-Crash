import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { UseFormProps, UseFormReturn, FieldValues } from 'react-hook-form';
import type { $ZodType } from 'zod/v4/core';

/**
 * Thin wrapper around useForm that wires zodResolver automatically.
 *
 * Instead of writing this in every form screen:
 *   useForm({ resolver: zodResolver(schema), ...options })
 *
 * Just write:
 *   useZodForm(schema, { defaultValues: ... })
 *
 * The generic TOut is inferred from the Zod schema output type,
 * so TypeScript knows the exact shape of values and errors.
 */
export function useZodForm<TOut extends FieldValues>(
  schema: $ZodType<TOut>,
  options?: Omit<UseFormProps<TOut>, 'resolver'>,
): UseFormReturn<TOut> {
  // zodResolver internals accept $ZodType from zod/v4/core — cast is safe here
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return useForm<TOut>({
    ...options,
    resolver: zodResolver(schema as any),
  }) as UseFormReturn<TOut>;
}
