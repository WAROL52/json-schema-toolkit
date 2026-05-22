// =============================================================================
// AutoForm — Composant Principal
// =============================================================================

import { useForm } from "@tanstack/react-form";
import { useMemo } from "react";
import { resolveSchema } from "../../core/resolver";
import { traverseSchema } from "../../core/traverser";
import { AutoFormField } from "./auto-form-field";
import type { AutoFormProps } from "./types";

export function AutoForm<TData extends object>({
  schema,
  adapter,
  registry,
  defaultValues,
  onSubmit,
  className,
  children,
}: AutoFormProps<TData>) {
  // 1. Résoudre le schéma ($ref, allOf...)
  const resolved = useMemo(() => resolveSchema(schema), [schema]);

  // 2. Générer les métadonnées de champs
  const fields = useMemo(() => traverseSchema(resolved), [resolved]);

  // 3. Initialiser TanStack Form
  const form = useForm({
    defaultValues: (defaultValues ?? {}) as TData,
    onSubmit: async ({ value }) => {
      await onSubmit(value);
    },
  });

  const renderFields = () => {
    return fields.map((field) => (
      <AutoFormField
        key={field.path}
        fieldMeta={field}
        form={form as any}
        adapter={adapter}
        registry={registry}
      />
    ));
  };

  const renderSubmit = () => {
    if (children) return children;
    return (
      <button
        type="submit"
        className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
      >
        Envoyer
      </button>
    );
  };

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <div className="space-y-4">{renderFields()}</div>
      {renderSubmit()}
    </form>
  );
}
