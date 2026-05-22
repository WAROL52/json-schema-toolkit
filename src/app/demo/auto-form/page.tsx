"use client";

import React, { useState } from "react";
import { AutoForm } from "@/lib/json-schema-toolkit/components/auto-form/auto-form";
import { type JsonSchema } from "@/lib/json-schema-toolkit/core/types";
import { zodAdapter } from "@/lib/json-schema-toolkit/adapters/zod";
import { FieldRegistry } from "@/lib/json-schema-toolkit/registry/field-registry";
import { setupStandardRegistry } from "@/lib/json-schema-toolkit/registry/standard-registry";
import { Button } from "@/components/ui/button";
import z from "zod";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Type, { TObject } from "typebox";

// 1. Définition du registre UI personnalisé pour la démo avec styles Tailwind simples
const myRegistry = new FieldRegistry();

setupStandardRegistry(myRegistry, {
  Input: ({
    field,
    error,
    onChange,
    id,
    value,
    label,
    className,
    disabled,
    placeholder,
  }) => {
    const invalid = !!error;
    const fieldProps = {
      "data-invalid": invalid,
      "aria-invalid": invalid,
    };
    return (
      <Field
        {...fieldProps}
        className={cn("gap-2 flex-wrap", className)}
        orientation={"vertical"}
      >
        <FieldLabel htmlFor={id} {...fieldProps}>
          {label || field.label || field.name}
        </FieldLabel>
        <Input
          id={id}
          type="text"
          name={field.name}
          value={value ? String(value) : ""}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          {...fieldProps}
        />
        <div className="basis-full">
          {error ? <FieldError>{error}</FieldError> : null}
          {field.description && (
            <FieldDescription className=" text-xs">
              {field.description}
            </FieldDescription>
          )}
        </div>
      </Field>
    );
  },
  Checkbox: ({ field, error, onChange, id, value }) => (
    <div className="flex items-center space-x-2 mb-4">
      <input
        id={id}
        className="w-4 h-4 text-primary rounded"
        type="checkbox"
        checked={value || false}
        onChange={(e) => onChange(e.target.checked)}
      />
      <label htmlFor={id} className="text-sm font-semibold">
        {field.label || field.name}
      </label>
    </div>
  ),
  NumberInput: ({ field, error, onChange, id, value }) => (
    <div className="flex flex-col space-y-1 mb-4">
      <label className="text-sm font-semibold" htmlFor={id}>
        {field.label || field.name}
      </label>
      <input
        id={id}
        className="px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-ring outline-none"
        type="number"
        name={field.name}
        value={value ? String(value) : ""}
        onChange={(e) => onChange(e.target.valueAsNumber || 0)}
      />
      {error ? <span className="text-destructive text-xs">{error}</span> : null}
      {field.description && (
        <span className="text-muted-foreground text-xs">
          {field.description}
        </span>
      )}
    </div>
  ),
});

// 2. Schémas de données
const profileSchema2: JsonSchema = {
  type: "object",
  required: ["username", "email", "age"],
  properties: {
    username: {
      type: "string",
      title: "Nom d'utilisateur",
      description:
        "Le nom d'utilisateur doit comporter au moins 3 caractères pour être valide.",
      "x-ui-placeholder": "Entrez votre nom d'utilisateur",
      minLength: 3,
    },
    email: {
      type: "string",
      title: "Adresse Email",
      format: "email",
      "x-ui-order": 2,
      "x-ui-placeholder": "Entrez votre adresse email",
      description:
        "L'email doit être au format valide (ex: example@domain.com)",
    },
    age: {
      type: "number",
      title: "Âge",
      minimum: 18,
      description: "Vous devez être majeur.",
    },
    subscribeNewsletter: {
      type: "boolean",
      title: "S'abonner à la newsletter",
      description: "Recevez nos dernières actualités.",
    },
  },
};

const profileSchema = Type.Object({
  username: Type.String({
    title: "Nom d'utilisateur",
    description:
      "Le nom d'utilisateur doit comporter au moins 3 caractères pour être valide.",
    minLength: 3,
    "x-ui-placeholder": "Entrez votre nom d'utilisateur",
  }),
});

const settingsSchema = Type.Object({
  theme: Type.Enum(["dark", "light", "system"], {}),
  notifications: Type.Boolean({
    title: "Activer les notifications",
    description: "Recevez des notifications pour les mises à jour importantes.",
  }),
});

const addressSchema: JsonSchema = {
  type: "object",
  title: "Lieu de Livraison",
  required: ["street", "city", "zipCode"],
  properties: {
    street: { type: "string", title: "Rue" },
    city: { type: "string", title: "Ville" },
    zipCode: { type: "integer", title: "Code Postal", minimum: 1000 },
    country: { type: "string", title: "Pays", default: "France" },
    contact: {
      type: "object",
      title: "Contact d'Urgence",
      properties: {
        phone: { type: "string", title: "Téléphone" },
        instructions: { type: "string", title: "Instructions pour le livreur" },
      },
    },
  },
};

const zodSchema = z.object({
  username: z.string().min(3, "Minimum 3 caractères"),
  email: z.string().email("Email invalide"),
  age: z.number().min(18, "Vous devez être majeur"),
  subscribeNewsletter: z.boolean().optional(),
  options: z
    .object({
      theme: z.enum(["dark", "light", "system"]).default("system"),
      notifications: z.boolean().default(true),
      preferences: z
        .object({
          receiveEmails: z.boolean().default(true),
          darkModeIntensity: z.number().min(0).max(100).default(50),
        })
        .optional(),
    })
    .describe("Options de configuration avancées"),
});

const zodAdapterSchema = zodAdapter.toJsonSchema(zodSchema);

export default function AutoFormDemo() {
  const [results, setResults] = useState<Record<string, any>>({});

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
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Cas 1 : Inscription Complète
          </h2>
          <p className="text-sm text-muted-foreground">
            Un schéma avec conditions requises (email, minLength, minimum).
          </p>
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <AutoForm
              schema={profileSchema}
              adapter={zodAdapter}
              registry={myRegistry}
              onSubmit={async ({ value }) =>
                setResults({ ...results, profile: value })
              }
            >
              <div className="pt-4">
                <Button type="submit">Valider l'inscription</Button>
              </div>
            </AutoForm>
          </div>
          {results.profile && (
            <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm">
              <pre>{JSON.stringify(results.profile, null, 2)}</pre>
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Cas 2 : Configuration Globale
          </h2>
          <p className="text-sm text-muted-foreground">
            Un schéma simple facultatif.
          </p>
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <AutoForm
              schema={settingsSchema}
              adapter={zodAdapter}
              registry={myRegistry}
              defaultValues={{ theme: "system", notifications: true }}
              onSubmit={({ value }) =>
                setResults({ ...results, settings: value })
              }
            >
              <div className="pt-4">
                <Button type="submit">Sauvegarder les Paramètres</Button>
              </div>
            </AutoForm>
          </div>
          {results.settings && (
            <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm">
              <pre>{JSON.stringify(results.settings, null, 2)}</pre>
            </div>
          )}
        </section>

        <section className="space-y-4 md:col-span-2">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Cas 3 : Imbrications et Validation Complexe
          </h2>
          <p className="text-sm text-muted-foreground">
            Un schéma contenant des objets imbriqués avec des sous-propriétés et
            valeurs par défaut.
          </p>
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <AutoForm
              schema={addressSchema}
              adapter={zodAdapter}
              registry={myRegistry}
              onSubmit={({ value }) =>
                setResults({ ...results, address: value })
              }
            >
              <div className="pt-4 flex justify-end">
                <Button type="submit">Valider l'Adresse</Button>
              </div>
            </AutoForm>
          </div>
          {results.address && (
            <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm">
              <pre>{JSON.stringify(results.address, null, 2)}</pre>
            </div>
          )}
        </section>

        <section className="space-y-4 md:col-span-2">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Cas 4 : Schéma Zod avec Adapter
          </h2>
          <p className="text-sm text-muted-foreground">
            Utilisation d'un schéma Zod converti en JSON Schema via le
            ZodAdapter avec validation intégrée.
          </p>
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <AutoForm
              schema={zodAdapterSchema}
              adapter={zodAdapter}
              registry={myRegistry}
              onSubmit={({ value }) => setResults({ ...results, zod: value })}
            >
              <div className="pt-4">
                <Button type="submit">Valider le Formulaire Zod</Button>
              </div>
            </AutoForm>
          </div>
          {results.zod && (
            <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm">
              <pre>{JSON.stringify(results.zod, null, 2)}</pre>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
