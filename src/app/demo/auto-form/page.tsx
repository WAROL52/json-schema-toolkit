"use client";

import { FieldInputExample } from "./_examples/field-input-example";
import { FieldTextareaExample } from "./_examples/field-textarea-example";

export default function AutoFormDemo() {
  return (
    <div className="container mx-auto py-10 px-4 space-y-12">
      <div>
        <h1 className="text-3xl font-bold mb-4">Démonstrations AutoForm</h1>
        <p className="text-muted-foreground mb-8">
          Formulaires générés automatiquement à la volée utilisant
          @tanstack/react-form, les resolveurs internes et le ZodAdapter pour la
          validation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FieldInputExample />
        <FieldTextareaExample />
      </div>
    </div>
  );
}
