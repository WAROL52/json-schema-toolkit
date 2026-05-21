// =============================================================================
// AutoForm — Types
// =============================================================================
import type { ReactNode } from "react";
import type { SchemaAdapter } from "../../adapters";
import type { JsonSchema } from "../../core/types";
import type { FieldRegistry } from "../../registry";

export interface AutoFormProps<TData extends object = any> {
  /** Schéma JSON brut. */
  schema: JsonSchema;
  /** Adaptateur pour la validation et conversion (Zod, Valibot...). */
  adapter: SchemaAdapter;
  /** Registre des composants UI. */
  registry?: FieldRegistry;
  /** Valeurs initiales. */
  defaultValues?: Partial<TData>;
  /** Callback lors de la soumission. */
  onSubmit: (data: TData) => void | Promise<void>;
  /** Classes CSS additionnelles pour le formulaire. */
  className?: string;
  /** Enfants optionnels (ex: boutons custom). */
  children?: ReactNode;
}
