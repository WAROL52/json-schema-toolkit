# 📐 JSON Schema Toolkit — Plan d'Implémentation Complet

> **Date :** Mai 2026  
> **Auteur :** Conversation entre warol52 et Antigravity (IA)  
> **Statut :** Validé après session de questions techniques

---

## 🎯 Décisions Techniques Finales (Issues des Questions)

| # | Question | Décision |
|---|---|---|
| 1 | Version JSON Schema | **Draft 7 + Draft 2020-12** (les deux) |
| 2 | Tooling | **Biome** (lint + format) |
| 3 | Tests | **Vitest** |
| 4 | oneOf/anyOf | **Sections collapsibles** (tous les champs visibles, groupés par variant) |
| 5 | Validation formulaire | **Hybride** : adapter par défaut + prop `validator` custom |
| 6 | i18n erreurs | **Oui**, système i18n dès le départ |
| 7 | Pagination tableau | **Les deux** : client-side ou server-side via prop `mode` |
| 8 | Tri/Recherche tableau | **Les deux** : client-side ou callbacks server-side |
| 9 | Debounce filtres | **Oui**, 300ms par défaut, prop configurable |
| 10 | Reset des filtres | **Oui**, bouton inclus par défaut |
| 11 | Adapters | **Hybride** : wrappers minces autour packages existants + API unifiée |
| 12 | CLI | **Non**, copy-paste manuel avec doc claire |
| 13 | Documentation visuelle | **Storybook** (stories pour chaque composant + cas d'usage) |

---

## 📁 Structure des Fichiers Définitive

```
json-schema-toolkit/
│
├── README.md                          # Guide global : philosophie, installation, exemples
├── biome.json                         # Config Biome partagée (copier dans le projet)
├── .storybook/                        # 📖 Configuration Storybook globale
│   ├── main.ts                        # Addons, framework (vite + react)
│   └── preview.ts                     # Décorateurs globaux (ThemeProvider, i18n...)
│
├── core/                              # ⚙️ Moteur headless — zéro dépendance UI/React
│   ├── index.ts                       # Export de l'API publique du core
│   ├── resolver.ts                    # Résolution $ref (Draft 7 + 2020-12) + fusion allOf
│   ├── traverser.ts                   # Walk/traverse de l'arbre de schéma
│   ├── normalizer.ts                  # Normalisation oneOf/anyOf/discriminated unions
│   ├── utils.ts                       # inferTSType(), getEnum(), getDefaultValue(), isRequired()
│   ├── i18n.ts                        # Système i18n : messages d'erreur par locale
│   ├── types.ts                       # Types TypeScript partagés (SchemaNode, FieldMeta, etc.)
│   └── core.md                        # Documentation technique autonome
│
├── adapters/                          # 🔌 Wrappers bidirectionnels (API unifiée)
│   ├── index.ts                       # Export de l'interface commune SchemaAdapter
│   ├── zod/
│   │   ├── jsonSchemaToZod.ts         # Wrapper de json-schema-to-zod
│   │   ├── zodToJsonSchema.ts         # Wrapper de zod-to-json-schema
│   │   └── README.md                  # npm i zod json-schema-to-zod zod-to-json-schema
│   ├── valibot/
│   │   ├── jsonSchemaToValibot.ts
│   │   ├── valibotToJsonSchema.ts
│   │   └── README.md
│   └── typebox/
│       ├── jsonSchemaToTypebox.ts
│       ├── typeboxToJsonSchema.ts
│       └── README.md
│
├── registry/                          # 🗂️ Système de résolution type+format+uiOption → Composant
│   ├── field-registry.ts              # Map + logique de résolution en cascade
│   ├── default-mappings.tsx           # Liaisons par défaut shadcn/ui
│   └── registry.md                   # Comment étendre le registre
│
└── components/                        # 🎨 Builders React (Tailwind v4 + shadcn)
    ├── AutoFormBuilder/
    │   ├── AutoFormBuilder.tsx        # Composant principal (TanStack Form)
    │   ├── FormFieldWrapper.tsx       # Label + Description + Erreur i18n
    │   ├── DiscriminatedSection.tsx   # Rendu oneOf/anyOf en sections collapsibles
    │   └── README.md
    ├── AutoTableBuilder/
    │   ├── AutoTableBuilder.tsx       # Composant principal (TanStack Table)
    │   ├── SubTable.tsx               # Sous-tables récursives (Object/Array)
    │   ├── TableToolbar.tsx           # Recherche + Pagination + Tri
    │   └── README.md
    └── AutoFilterBuilder/
        ├── AutoFilterBuilder.tsx      # Composant principal (nuqs)
        ├── FilterResetButton.tsx      # Bouton reset inclus par défaut
        ├── AutoFilterBuilder.stories.tsx
        └── README.md
│
└── stories/                           # 📖 Stories transversales et démos
    ├── Introduction.mdx               # Page d'accueil Storybook
    ├── CorePlayground.stories.tsx     # Test interactif du moteur core
    └── KitchenSink.stories.tsx        # Démo complète : Form + Table + Filter ensemble
```

---

## 🗺️ Plan d'Implémentation par Phases

### Phase 1 — Moteur Core (`core/`)
**Durée estimée : 3-5 jours**  
**Priorité : CRITIQUE — tout depend de cette brique**

#### 1.1 `types.ts` — Définir les contrats TypeScript

```typescript
// Les types centraux qui traversent TOUT le projet
export type JsonSchemaDraft = "draft-7" | "draft-2020-12";

export interface FieldMeta {
  path: string;          // "user.address.city"
  type: string;          // "string" | "number" | "boolean" | "object" | "array"
  format?: string;       // "date" | "email" | "uri" | ...
  uiOptions?: Record<string, unknown>; // "x-ui-widget": "markdown"
  required: boolean;
  label?: string;        // title
  description?: string;
  enum?: unknown[];
  defaultValue?: unknown;
  children?: FieldMeta[];    // Pour object/array
  variants?: FieldMeta[][];  // Pour oneOf/anyOf (chaque variant = tableau de champs)
}
```

#### 1.2 `resolver.ts` — Résolution `$ref` + fusion `allOf`

- Détecter `$defs` (Draft 2020-12) ET `definitions` (Draft 7)
- Remplacer chaque `$ref` par une copie profonde de sa définition (deep clone)
- Protection anti-boucle infinie avec un `Set` des refs en cours de résolution
- Fusionner `allOf` : merger `properties` + concat `required[]`

#### 1.3 `normalizer.ts` — Normalisation des unions

- `oneOf` / `anyOf` → produire un tableau `variants: FieldMeta[][]`
- Détecter le discriminant (propriété commune qui distingue les variantes)
- Chaque variant devient une section collapsible dans AutoFormBuilder

#### 1.4 `traverser.ts` — API de marche

```typescript
// API publique du core
export function resolveSchema(schema: unknown, draft?: JsonSchemaDraft): ResolvedSchema
export function traverseSchema(schema: ResolvedSchema): FieldMeta[]
export function getFieldMeta(schema: ResolvedSchema, path: string): FieldMeta | null
```

#### 1.5 `i18n.ts` — Système de messages

```typescript
export type Locale = "fr" | "en" | string;

export interface I18nMessages {
  required: string;
  minLength: (min: number) => string;
  maxLength: (max: number) => string;
  minimum: (min: number) => string;
  maximum: (max: number) => string;
  pattern: (pattern: string) => string;
  // ...
}

export const defaultMessages: Record<Locale, I18nMessages> = {
  en: { required: "This field is required", ... },
  fr: { required: "Ce champ est obligatoire", ... }
};
```

#### Tests Vitest Phase 1
```
core/
└── __tests__/
    ├── resolver.test.ts    # $ref circulaires, allOf deep merge
    ├── traverser.test.ts   # Extraction correcte de tout type de champ
    └── normalizer.test.ts  # oneOf/anyOf → variants[]
```

---

### Phase 2 — Adapters Hybrides (`adapters/`)
**Durée estimée : 2-3 jours**

#### Interface commune (contrat unifié)

```typescript
// adapters/index.ts
export interface SchemaAdapter {
  name: string;
  // JSON Schema → validateur natif (Zod Schema, Valibot Schema...)
  fromJsonSchema: <T>(schema: object) => T;
  // Validateur natif → JSON Schema
  toJsonSchema: (schema: unknown) => object;
  // Valider des données brutes, retourner les erreurs formatées
  validate: (schema: unknown, data: unknown) => ValidationResult;
}

export interface ValidationResult {
  success: boolean;
  errors?: ValidationError[];
}
```

#### Implémentation Zod (exemple)

```typescript
// adapters/zod/jsonSchemaToZod.ts
import { parseSchema } from "json-schema-to-zod"; // package existant
import type { ZodSchema } from "zod";

export const zodAdapter: SchemaAdapter = {
  name: "zod",
  fromJsonSchema: (schema) => parseSchema(schema) as ZodSchema,
  toJsonSchema: (zodSchema) => zodToJsonSchema(zodSchema as ZodSchema),
  validate: (zodSchema, data) => {
    const result = (zodSchema as ZodSchema).safeParse(data);
    return result.success
      ? { success: true }
      : { success: false, errors: formatZodErrors(result.error) };
  }
};
```

**Packages à wrapper :**
- Zod: `json-schema-to-zod` + `zod-to-json-schema`
- Valibot: `@valibot/to-json-schema` + adapter custom (peu de solutions existantes)
- Typebox: `@sinclair/typebox` (API native bidirectionnelle)

---

### Phase 3 — Registre Extensible (`registry/`)
**Durée estimée : 1-2 jours**

#### `field-registry.ts` — Logique de résolution en cascade

```typescript
type RegistryKey = string; // "string:email:default" | "string:date" | "number" | ...

export const fieldRegistry = {
  mappings: new Map<RegistryKey, React.ComponentType<FieldProps>>(),

  register(key: RegistryKey, component: React.ComponentType<FieldProps>) {
    this.mappings.set(key, component);
  },

  resolve(type: string, format?: string, uiOption?: string): React.ComponentType<FieldProps> {
    // Cascade: exact > type+format > type > fallback
    return (
      this.mappings.get(`${type}:${format}:${uiOption}`) ||
      this.mappings.get(`${type}:${format}`) ||
      this.mappings.get(type) ||
      FallbackInput
    );
  }
};
```

#### `default-mappings.tsx` — Liaisons shadcn par défaut

| Clé | Composant shadcn |
|---|---|
| `string` | `<Input type="text">` |
| `string:email` | `<Input type="email">` |
| `string:date` | `<DatePicker>` (shadcn Calendar) |
| `string:uri` | `<Input type="url">` |
| `number` | `<Input type="number">` |
| `boolean` | `<Switch>` |
| `string:enum` | `<Select>` |
| `array:string:enum` | `<MultiSelect>` (Combobox shadcn) |
| `string:markdown` | `<Textarea>` (override suggéré) |

---

### Phase 4 — AutoFormBuilder (`components/AutoFormBuilder/`)
**Durée estimée : 4-6 jours**

#### Props de AutoFormBuilder

```typescript
interface AutoFormBuilderProps<T extends object> {
  schema: object;                        // JSON Schema (Draft 7 ou 2020-12)
  onSubmit: (data: T) => void | Promise<void>;
  defaultValues?: Partial<T>;
  
  // Validation
  adapter?: SchemaAdapter;               // zodAdapter | valibotAdapter | typeboxAdapter
  validator?: (data: unknown) => ValidationResult; // validator 100% custom
  
  // i18n
  locale?: Locale;                       // "fr" | "en" | ...
  messages?: Partial<I18nMessages>;      // Override messages spécifiques
  
  // Personnalisation UI
  overrides?: Record<string, React.ComponentType<FieldProps>>; // path → composant
  registryOverrides?: Record<string, React.ComponentType<FieldProps>>; // clé → composant
  
  // Layout
  className?: string;
  submitLabel?: string;
}
```

#### Algorithme de rendu récursif

```
renderField(fieldMeta: FieldMeta):
  if fieldMeta.variants → <DiscriminatedSection variants={fieldMeta.variants} />
  if fieldMeta.type === "object" → <fieldset> + renderField() pour chaque enfant
  if fieldMeta.type === "array" → TanStack Form Field Array + renderField() pour items
  else → registry.resolve(type, format, uiOption) → rendu du composant approprié

Wrapper systématique : FormFieldWrapper 
  = <Label/> + <FieldComponent/> + <Description/> + <ErrorMessage i18n/>
```

#### `DiscriminatedSection.tsx` — Rendu oneOf/anyOf

```tsx
// Chaque variant dans un <Collapsible> shadcn
// Détection automatique du discriminant pour label les sections
// Prop "openVariant" pour contrôler quel variant est ouvert
```

---

### Phase 5 — AutoTableBuilder (`components/AutoTableBuilder/`)
**Durée estimée : 3-4 jours**

#### Props

```typescript
interface AutoTableBuilderProps<T> {
  schema: object;
  data: T[];
  
  // Mode pagination
  pagination?: "client" | "server";
  pageCount?: number;              // server-side seulement
  onPaginationChange?: (state: PaginationState) => void;
  
  // Mode tri
  sorting?: "client" | "server";
  onSortingChange?: (state: SortingState) => void;
  
  // Mode recherche
  globalFilter?: "client" | "server";
  onGlobalFilterChange?: (value: string) => void;
  
  // Colonnes
  columnOverrides?: Partial<Record<string, ColumnDef<T>>>;
  hiddenColumns?: string[];
}
```

#### Génération automatique des colonnes

```typescript
function schemaToColumnDefs(schema: object): ColumnDef<unknown>[] {
  const fields = traverseSchema(resolveSchema(schema));
  return fields.map(field => ({
    accessorKey: field.path,
    header: field.label ?? field.path,
    cell: field.type === "object" || field.type === "array"
      ? ({ row }) => <SubTableButton data={row.getValue(field.path)} schema={field} />
      : ({ row }) => renderCellValue(row.getValue(field.path), field)
  }));
}
```

#### `SubTable.tsx` — Rendu récursif

- Bouton déclencheur → ouvre un `<Sheet>` shadcn
- À l'intérieur : nouvelle instance `<AutoTableBuilder>` avec le sous-schéma

---

### Phase 6 — AutoFilterBuilder (`components/AutoFilterBuilder/`)
**Durée estimée : 2-3 jours**

#### Props

```typescript
interface AutoFilterBuilderProps {
  schema: object;
  filterableFields?: string[];     // Si absent, tous les champs primitifs sont filtrables
  debounceMs?: number;             // 300ms par défaut
  showResetButton?: boolean;       // true par défaut
  locale?: Locale;
  onFiltersChange?: (filters: Record<string, unknown>) => void; // callback optionnel
}
```

#### Mapping nuqs

```typescript
// Mapping automatique JSON Schema type → parser nuqs
const nuqsParsers: Record<string, ParserBuilder<unknown>> = {
  "string": parseAsString,
  "number": parseAsFloat,
  "integer": parseAsInteger,
  "boolean": parseAsBoolean,
  "string:enum": parseAsStringLiteral(enumValues),
};
```

#### Composant FilterResetButton

- Efface tous les params nuqs liés au filtre
- Inclus par défaut, peut être `hidden` via prop

---

## 🔗 Dépendances par Module

### Core (zéro dépendance runtime)
```bash
# dev uniquement
npm i -D vitest @vitest/ui typescript biome
```

### Storybook
```bash
# Initialisation (dans le projet de dev/démo)
npx storybook@latest init

# Addons recommandés
npm i -D @storybook/addon-essentials @storybook/addon-a11y @storybook/addon-docs

# Pour les controls liés au JSON Schema
npm i -D @storybook/addon-controls
```

### Adapters
```bash
# Zod
npm i zod json-schema-to-zod zod-to-json-schema

# Valibot  
npm i valibot @valibot/to-json-schema

# TypeBox
npm i @sinclair/typebox
```

### AutoFormBuilder
```bash
npm i @tanstack/react-form
npx shadcn@latest add input label textarea select switch calendar popover
npx shadcn@latest add collapsible
```

### AutoTableBuilder
```bash
npm i @tanstack/react-table
npx shadcn@latest add table sheet button badge
```

### AutoFilterBuilder
```bash
npm i nuqs
npx shadcn@latest add input select button popover
```

---

## 🚦 Ordre d'Implémentation Recommandé

```
Phase 1: core/types.ts → core/resolver.ts → core/traverser.ts → core/normalizer.ts → core/i18n.ts
         └── Tests Vitest au fil de l'eau

Phase 2: adapters/index.ts (interface) → adapters/zod/ → adapters/valibot/ → adapters/typebox/

Phase 3: registry/field-registry.ts → registry/default-mappings.tsx

Phase 4: AutoFormBuilder (le plus complexe — commencer par les types simples, puis récursivité)
         FormFieldWrapper → champs primitifs → object/array → oneOf/anyOf
         └── Stories Storybook au fil du développement de chaque variant

Phase 5: AutoTableBuilder (colonnes simples → sous-tables → pagination/tri/recherche)
         └── Stories : table simple, server-side, sous-tables

Phase 6: AutoFilterBuilder (mapping nuqs → debounce → reset)
         └── Stories : filtres basiques, tous types, reset

Phase 7: Storybook — polish et docs finales
         CorePlayground → KitchenSink → Introduction.mdx → déploiement Chromatic (optionnel)
```

---

## ⚠️ Règles d'Or (Anti-Maintenance)

1. **Zéro cross-import** entre dossiers `components/` (AutoFormBuilder ne peut PAS importer AutoTableBuilder)
2. **Zéro `tailwind.config.js`** custom dans le code — uniquement variables CSS système (`bg-background`, `text-foreground`)
3. **Tout import UI** dans `registry/` et `components/`, jamais dans `core/` ni `adapters/`
4. **Tests unitaires** pour `core/` : 100% coverage requis (c'est le cerveau du projet)
5. **README.md** obligatoire dans chaque dossier avec commandes d'installation exactes
6. **Types stricts** : `strict: true` dans `tsconfig.json`, Biome en mode `recommended`
7. **Story obligatoire** pour chaque composant : au minimum 3 stories (cas simple, cas complexe, edge case)

---

## 📋 Checklist de Démarrage

- [ ] Initialiser le projet avec `biome init` et `vitest` configuré
- [ ] Initialiser Storybook (`npx storybook@latest init`)
- [ ] Phase 1 : core complet + tests
- [ ] Phase 2 : adapter Zod en premier (le plus utilisé)
- [ ] Phase 3 : registre avec mappings shadcn
- [ ] Phase 4 : AutoFormBuilder — types simples d'abord + stories
- [ ] Phase 5 : AutoTableBuilder — colonnes plates d'abord + stories
- [ ] Phase 6 : AutoFilterBuilder — champs string/number d'abord + stories
- [ ] Phase 7 : Storybook polish — KitchenSink + Introduction.mdx
- [ ] README global avec exemples copy-paste complets

---

## 💬 Résumé de la Conversation (Contexte Q&A)

**Projet :** JSON Schema Toolkit — écosystème copy-paste (à la shadcn/ui)  
**Environnement :** Next.js/React, Tailwind v4, shadcn/ui  
**Distribution :** Copy-paste direct dans les projets, pas de package npm  

**Réponses aux questions :**
- Draft 7 + Draft 2020-12 supportés
- Biome pour lint/format, Vitest pour les tests
- oneOf/anyOf → sections collapsibles (tous les variantes visibles)
- Validation : adapter par défaut + prop `validator` custom possible
- i18n : système de messages dès le départ (fr + en)
- Pagination et tri : client-side ET server-side via prop `mode`
- Debounce sur filtres : 300ms par défaut, configurable
- Bouton reset filtres : inclus par défaut
- Adapters : wrappers hybrides minces autour de packages existants
- Pas de CLI : copy-paste manuel avec documentation claire
