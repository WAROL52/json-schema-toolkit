"use client";

import React from "react";
import { AutoTable } from "@/lib/json-schema-toolkit/components/auto-table/auto-table";
import { type JsonSchema } from "@/lib/json-schema-toolkit/core/types";

const userSchema: JsonSchema = {
  type: "object",
  title: "Liste des Utilisateurs",
  description: "Liste des utilisateurs actifs enregistrés sur la plateforme.",
  properties: {
    id: { type: "string", title: "ID User" },
    name: { type: "string", title: "Nom Complet" },
    age: { type: "number", title: "Âge" },
    isActive: { type: "boolean", title: "Actif" },
    metadata: {
      type: "object",
      title: "Métadonnées",
      properties: {
        lastLogin: {
          type: "string",
          format: "date-time",
          title: "Dernière Connexion",
        },
        role: { type: "string", title: "Rôle Plateforme" },
      },
    },
  },
};

const userData = [
  {
    id: "U-001",
    name: "Alice Dupont",
    age: 28,
    isActive: true,
    metadata: {
      lastLogin: "2023-11-20T10:00:00Z",
      role: "Admin",
    },
  },
  {
    id: "U-002",
    name: "Bob Martin",
    age: 34,
    isActive: false,
    metadata: {
      lastLogin: "2023-10-15T08:30:00Z",
      role: "User",
    },
  },
  {
    id: "U-003",
    name: "Charlie Leroy",
    age: 42,
    isActive: true,
    metadata: {
      lastLogin: "2023-11-22T14:45:00Z",
      role: "Moderator",
    },
  },
];

const transactionSchema: JsonSchema = {
  type: "object",
  title: "Historique des Transactions",
  description: "Dernières transactions financières effectuées.",
  properties: {
    txId: { type: "string", title: "Transaction ID" },
    amount: { type: "number", title: "Montant (€)" },
    status: {
      type: "string",
      title: "Statut",
      description: "État de la transaction",
    },
  },
};

const transactionData = Array.from({ length: 45 }).map((_, i) => ({
  txId: `TX-100${i}`,
  amount: parseFloat((Math.random() * 500).toFixed(2)),
  status: i % 3 === 0 ? "Failed" : "Success",
}));

export default function AutoTableDemo() {
  return (
    <div className="container mx-auto py-10 px-4 space-y-12">
      <div>
        <h1 className="text-3xl font-bold mb-4">Démonstrations AutoTable</h1>
        <p className="text-muted-foreground mb-8">
          Exemples de l'utilisation du composant AutoTable depuis le
          json-schema-toolkit.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">
          Cas 1 : Tableau simple avec objets imbriqués
        </h2>
        <p className="text-sm text-muted-foreground">
          Les objets imbriqués comme{" "}
          <code className="bg-muted p-1 rounded">metadata</code> génèrent un
          bouton de déploiement (détail) natif.
        </p>
        <AutoTable schema={userSchema} data={userData} />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">
          Cas 2 : Pagination et Recherche
        </h2>
        <p className="text-sm text-muted-foreground">
          Recherche globale activée avec pagination pageSize = 5.
        </p>
        <AutoTable
          schema={transactionSchema}
          data={transactionData}
          pagination={{ enabled: true, pageSize: 5 }}
          globalFilter={{
            enabled: true,
            placeholder: "Rechercher une transaction...",
          }}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">
          Cas 3 : Données massives sans pagination
        </h2>
        <p className="text-sm text-muted-foreground">
          Un tableau de 45 lignes sans pagination (scroll vertical).
        </p>
        <div className="h-96 overflow-auto border rounded-xl shadow-inner">
          <AutoTable
            schema={transactionSchema}
            data={transactionData}
            pagination={{ enabled: false }}
          />
        </div>
      </section>
    </div>
  );
}
