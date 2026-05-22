"use client";

import React, { useState } from "react";
import { AutoForm } from "@/lib/json-schema-toolkit/components/auto-form/auto-form";
import { type JsonSchema } from "@/lib/json-schema-toolkit/core/types";
import { zodAdapter } from "@/lib/json-schema-toolkit/adapters/zod";
import { FieldRegistry } from "@/lib/json-schema-toolkit/registry/field-registry";
import { setupStandardRegistry } from "@/lib/json-schema-toolkit/registry/standard-registry";
import { Button } from "@/components/ui/button";

// 1. Définition du registre UI personnalisé pour la démo avec styles Tailwind simples
const myRegistry = new FieldRegistry();

setupStandardRegistry(myRegistry, {
  Input: ({ field, meta }) => (
    <div className="flex flex-col space-y-1 mb-4">
      <label className="text-sm font-semibold">{meta.title || meta.name}</label>
      <input
        className="px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-ring outline-none"
        type="text"
        name={field.name}
        value={field.state.value || ""}
        onChange={(e) => field.handleChange(e.target.value)}
      />
      {field.state.meta.errors?.length ? (
        <span className="text-destructive text-xs">
          {field.state.meta.errors[0]?.toString()}
        </span>
      ) : null}
      {meta.description && (
        <span className="text-muted-foreground text-xs">{meta.description}</span>
      )}
    </div>
  ),
  NumberInput: ({ field, meta }) => (
    <div className="flex flex-col space-y-1 mb-4">
      <label className="text-sm font-semibold">{meta.title || meta.name}</label>
      <input
        className="px-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-ring outline-none"
        type="number"
        name={field.name}
        value={field.state.value || ""}
        onChange={(e) => field.handleChange(e.target.valueAsNumber || 0)}
      />
      {field.state.meta.errors?.length ? (
        <span className="text-destructive text-xs">
          {field.state.meta.errors[0]?.toString()}
        </span>
      ) : null}
      {meta.description && (
        <span className="text-muted-foreground text-xs">{meta.description}</span>
      )}
    </div>
  ),
  Checkbox: ({ field, meta }) => (
    <div className="flex items-center space-x-2 mb-4">
      <input
        type="checkbox"
        id={field.name}
        checked={field.state.value || false}
        onChange={(e) => field.handleChange(e.target.checked)}
        className="w-4 h-4 text-primary rounded"
      />
      <label htmlFor={field.name} className="text-sm font-semibold">
        {meta.title || meta.name}
      </label>
      {meta.description && (
        <span className="text-muted-foreground text-xs ml-2">{meta.description}</span>
      )}
    </div>
  ),
});

// 2. Schémas de données
const profileSchema: JsonSchema = {
  type: "object",
  required: ["username", "email", "age"],
  properties: {
    username: {
      type: "string",
      title: "Nom d'utilisateur",
      description: "Minimum 3 caractères.",
      minLength: 3,
    },
    email: {
      type: "string",
      title: "Adresse Email",
      format: "email",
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

const settingsSchema: JsonSchema = {
  type: "object",
  title: "Configuration",
  properties: {
    theme: {
      type: "string",
      title: "Thème UI",
      description: "ex: dark, light, system",
    },
    notifications: {
      type: "boolean",
      title: "Activer les notifications Push",
    },
  },
};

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
              onSubmit={(v) => setResults({ ...results, profile: v })}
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
          <p className="text-sm text-muted-foreground">Un schéma simple facultatif.</p>
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <AutoForm
              schema={settingsSchema}
              adapter={zodAdapter}
              registry={myRegistry}
              defaultValues={{ theme: "system", notifications: true }}
              onSubmit={(v) => setResults({ ...results, settings: v })}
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
              onSubmit={(v) => setResults({ ...results, address: v })}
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
      </div>
    </div>
  );
}
