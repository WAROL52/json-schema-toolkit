"use client";

import { AutoForm } from "@/lib/json-schema-toolkit/components";
import Type from "typebox";
import { myAutoFormRegistry } from "../registry";
import { ViewResult } from "../view-result";
import { Button } from "@/components/ui/button";

const schema = Type.Object(
  {
    username: Type.String({
      title: "Username",
      description: "Choose a unique username for your account.",
      placeholder: "Max Leiter",
      minLength: 3,
      maxLength: 50,
      "x-ui-widget": "test6",
      "auto-form": {
        icon: "user",
      },
    }),
    password: Type.String({
      title: "Password",
      description: "Must be at least 8 characters long.",
      placeholder: "********",
      minLength: 8,
      format: "password",
    }),
  },
  {
    title: "User Login",
    description: "Please enter your username and password to log in.",
  },
);

export function FieldInputExample() {
  return (
    <ViewResult
      title="Exemple de champ Input personnalisé"
      description="Cet exemple montre comment utiliser un champ Input personnalisé dans AutoForm en utilisant un registre personnalisé. Le champ Input est stylisé avec Tailwind CSS et gère les erreurs de validation."
    >
      {({ onSubmit }) => {
        return (
          <AutoForm
            schema={schema}
            registry={myAutoFormRegistry}
            onSubmit={onSubmit}
          >
            <div className="pt-4">
              <Button type="submit">Valider</Button>
            </div>
          </AutoForm>
        );
      }}
    </ViewResult>
  );
}
