import os

html_content = """<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Cahier des Charges - JSON Schema Toolkit</title>
    <style>
        @page {
            size: A4;
            margin: 20mm 15mm;
            @bottom-right {
                content: "Page " counter(page) " / " counter(pages);
                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                font-size: 8pt;
                color: #64748b;
            }
            @bottom-left {
                content: "JSON Schema Toolkit — Spécifications Techniques";
                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                font-size: 8pt;
                font-weight: bold;
                color: #475569;
            }
        }
        
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 10pt;
            line-height: 1.6;
            color: #1e293b;
            margin: 0;
            padding: 0;
        }

        /* Couverture Professionnelle */
        .cover-page {
            page-break-after: always;
            height: 100%;
            padding-top: 40mm;
            box-sizing: border-box;
        }
        .cover-tag {
            display: inline-block;
            background-color: #eff6ff;
            color: #2563eb;
            font-size: 9pt;
            font-weight: bold;
            letter-spacing: 1px;
            text-transform: uppercase;
            padding: 6px 12px;
            border-radius: 4px;
            margin-bottom: 20px;
        }
        h1 {
            font-size: 28pt;
            color: #0f172a;
            margin: 0 0 10px 0;
            line-height: 1.1;
            font-weight: 800;
            letter-spacing: -1px;
        }
        .subtitle {
            font-size: 14pt;
            color: #475569;
            margin: 0 0 60mm 0;
            font-weight: 300;
        }
        .meta-box {
            border-top: 2px solid #e2e8f0;
            padding-top: 20px;
        }
        .meta-item {
            margin-bottom: 8px;
            font-size: 10pt;
            color: #334155;
        }
        .meta-label {
            font-weight: bold;
            color: #64748b;
            display: inline-block;
            width: 140px;
        }

        /* Contenu standard */
        h2 {
            font-size: 15pt;
            color: #1e3a8a;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 6px;
            margin-top: 30px;
            margin-bottom: 15px;
            page-break-after: avoid;
        }
        h3 {
            font-size: 11pt;
            color: #0f172a;
            margin-top: 20px;
            margin-bottom: 8px;
            page-break-after: avoid;
        }
        p {
            margin-top: 0;
            margin-bottom: 12px;
            text-align: justify;
        }
        
        /* Listes */
        ul, ol {
            margin-top: 0;
            margin-bottom: 15px;
            padding-left: 20px;
        }
        li {
            margin-bottom: 6px;
        }
        
        /* Tableaux */
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            page-break-inside: avoid;
        }
        th, td {
            padding: 8px 12px;
            font-size: 9.5pt;
            text-align: left;
            border-bottom: 1px solid #e2e8f0;
        }
        th {
            background-color: #f8fafc;
            color: #0f172a;
            font-weight: bold;
            border-bottom: 2px solid #cbd5e1;
        }
        tr:nth-child(even) td {
            background-color: #fdfdfd;
        }
        
        /* Blocs d'alertes & Code */
        .callout {
            background-color: #f0fdf4;
            border-left: 4px solid #16a34a;
            padding: 12px 15px;
            margin: 15px 0;
            border-radius: 0 4px 4px 0;
            page-break-inside: avoid;
        }
        .callout-title {
            font-weight: bold;
            color: #14532d;
            margin-bottom: 4px;
        }
        
        .code-box {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 10px 14px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 8.5pt;
            color: #0f172a;
            margin: 15px 0;
            white-space: pre-wrap;
            page-break-inside: avoid;
        }

        .math {
            font-family: 'Times New Roman', serif;
            font-style: italic;
            font-weight: bold;
            color: #1e3a8a;
        }
    </style>
</head>
<body>

    <div class="cover-page">
        <div class="cover-tag">CAHIER DES CHARGES</div>
        <h1>JSON Schema Toolkit</h1>
        <div class="subtitle">Architecture Logicielle & Spécifications Étape par Étape</div>
        
        <div class="meta-box">
            <div class="meta-item"><span class="meta-label">Auteur :</span> Développeur Core Architect</div>
            <div class="meta-item"><span class="meta-label">Statut :</span> Validé / Prêt pour Implémentation</div>
            <div class="meta-item"><span class="meta-label">Objectif :</span> Zéro Maintenance & Copy-Paste Friendly</div>
            <div class="meta-item"><span class="meta-label">Environnement :</span> Next.js/React, Tailwind v4, Shadcn/ui</div>
            <div class="meta-item"><span class="meta-label">Date de Révision :</span> Mai 2026</div>
        </div>
    </div>

    <h2>1. Vision Globale & Philosophie d'Architecture</h2>
    <p>
        Le <strong>JSON Schema Toolkit</strong> est un écosystème d'outils interconnectés mais strictement découplés, conçu pour générer des interfaces UI dynamiques (Formulaires, Tableaux, Filtres) et des convertisseurs de schéma bi-directionnels à partir de schémas JSON (Draft 7 / Draft 2020-12).
    </p>
    <p>
        La philosophie centrale du projet repose sur le concept de <strong>"Copy-Paste de composants"</strong> popularisé par Shadcn/ui. Contrairement à une bibliothèque classique publiée sous forme de package NPM lourd, ce toolkit est conçu pour être copié-collé directement dans la structure interne d'un projet applicatif. 
    </p>
    
    <h3>Les 3 Piliers Directeurs :</h3>
    <ul>
        <li><strong>Zéro Coût de Maintenance Central :</strong> L'architecture isole le moteur algorithmique des couches graphiques. Si une mise à jour CSS ou UI survient, aucun algorithme de parsing n'est altéré.</li>
        <li><strong>Découplage UI Strict :</strong> Les composants graphiques dépendent de Tailwind v4 natif et des primitives standard sans surcharge de configuration globale (<code>tailwind.config.js</code>).</li>
        <li><strong>Extensibilité par Injection :</strong> Aucun composant ne doit contenir de structures conditionnelles rigides (ex: <code>switch(type)</code> massif). Le choix du rendu se fait via un registre de résolution de types extensible.</li>
    </ul>

    <h2>2. Spécifications de l'Arborescence & Fichiers</h2>
    <p>
        Pour garantir l'isolation complète des modules lors du copier-coller, la structure de fichiers standardisée suivante doit être scrupuleusement respectée à la racine du dossier cible :
    </p>

    <div class="code-box">json-schema-toolkit/
├── core/                              # Moteur algorithmique indépendant de l'UI
│   ├── index.ts                       # Point d'entrée des APIs publiques du moteur
│   ├── resolver.ts                    # Résolution récursive des $ref et fusion allOf
│   ├── traverser.ts                   # Algorithmes de marche et d'inspection d'arbre
│   ├── utils.ts                       # Extraction d'enums, valeurs par défaut et types TS
│   └── core.md                        # Documentation autonome du moteur core
├── registry/                          # Système de mapping UI interchangeable
│   ├── field-registry.ts              # Structure de données et types du registre
│   └── default-mappings.tsx           # Liaisons par défaut avec les composants Shadcn
└── components/                        # Composants UI d'interface utilisateur
    ├── AutoFormBuilder/
    │   ├── AutoFormBuilder.tsx        # Moteur de formulaire basé sur TanStack Form
    │   ├── FormFieldWrapper.tsx       # Layout atomique du champ (Label, Erreur, Description)
    │   └── README.md                  # Instructions d'intégration et exemples d'overrides
    ├── AutoTableBuilder/
    │   ├── AutoTableBuilder.tsx       # Tableaux dynamiques basés sur TanStack Table
    │   ├── SubTable.tsx               # Rendu récursif et imbriqué des objets/tableaux
    │   └── README.md                  # Documentation et gestion des états complexes
    └── AutoFilterBuilder/
        ├── AutoFilterBuilder.tsx      # Panneau de filtres synchronisé avec l'URL via nuqs
        └── README.md                  # Guide de couplage avec les paramètres de requête</div>

    <h2>3. Plan d'Implémentation Étape par Étape</h2>
    
    <table>
        <thead>
            <tr>
                <th style="width: 15%;">Phase</th>
                <th style="width: 35%;">Module Éléments</th>
                <th style="width: 50%;">Critères d'Acceptation & Spécifications</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Phase 1</strong></td>
                <td>Moteur Core Headless<br><code>(core/*)</code></td>
                <td>Résolution complète sans boucle infinie des références circulaires <code>$ref</code>. Fusion structurelle des intersections <code>allOf</code>. Extraction déterministe des types natifs, formats et métadonnées UI. Écriture d'une suite de tests unitaires purs sans React.</td>
            </tr>
            <tr>
                <td><strong>Phase 2</strong></td>
                <td>Adaptateurs de Validation<br><code>(adapters/*)</code></td>
                <td>Fonctions de conversion bidirectionnelle : <code>jsonSchemaToZod</code>, <code>zodToJsonSchema</code> (et équivalents Valibot/Typebox). Prise en charge stricte de l'inférence TypeScript via <span class="math">X = \text{InferredType}</span>.</td>
            </tr>
            <tr>
                <td><strong>Phase 3</strong></td>
                <td>Registre de Composants<br><code>(registry/*)</code></td>
                <td>Création d'une clé d'indexation composite <span class="math">K = \text{type} + \text{format} + \text{uiOption}</span>. Mise en place de la fonction globale d'override utilisable directement via les propriétés de configuration de l'UI.</td>
            </tr>
            <tr>
                <td><strong>Phase 4</strong></td>
                <td>AutoFormBuilder<br><code>(TanStack Form)</code></td>
                <td>Rendu dynamique et récursif. Gestion de l'état asynchrone, validation en temps réel via l'adaptateur validateur sélectionné, et gestion propre des tableaux d'objets imbriqués dynamiques.</td>
            </tr>
            <tr>
                <td><strong>Phase 5</strong></td>
                <td>AutoTableBuilder<br><code>(TanStack Table)</code></td>
                <td>Génération automatique des colonnes typées. Implémentation du pattern de sous-tables expansibles pour les types de données complexes (Object, Array).</td>
            </tr>
            <tr>
                <td><strong>Phase 6</strong></td>
                <td>AutoFilterBuilder<br><code>(nuqs)</code></td>
                <td>Génération d'interfaces de filtrage. Mapping automatique de l'état des filtres vers l'URL sous forme d'états typés et persistants avec dé-sérialisation automatique au rechargement.</td>
            </tr>
        </tbody>
    </table>

    <div class="callout">
        <div class="callout-title">Important pour le déploiement</div>
        Chaque sous-dossier doit être totalement indépendant. L'absence d'un module comme <code>AutoTableBuilder</code> ne doit en aucun cas bloquer la compilation ou casser l'exécution de <code>AutoFormBuilder</code>.
    </div>

    <div style="page-break-after: always;"></div>

    <h2>4. Spécifications Techniques Détaillées des Composants</h2>

    <h3>4.1 Moteur Core : Algorithme de Résolution de Nœuds</h3>
    <p>
        Le fichier <code>resolver.ts</code> doit implémenter un parseur capable de transformer un arbre JSON Schema complexe en un arbre plat de métadonnées. L'algorithme doit suivre le formalisme suivant :
    </p>
    <ul>
        <li>Analyser le schéma d'entrée et extraire le dictionnaire de définitions localisé dans <code>$defs</code> ou <code>definitions</code>.</li>
        <li>Remplacer chaque instance de <code>{"$ref": "#/$defs/Nom"}</code> par une copie profonde de sa définition préalablement résolue.</li>
        <li>En cas de détection de propriétés imbriquées sous une directive <code>allOf</code>, fusionner les listes de <code>required</code> ainsi que les dictionnaires de <code>properties</code> sous un seul et unique objet consolidé.</li>
    </ul>

    <h3>4.2 Registre de Composants : Système de Résolution Extensible</h3>
    <p>
        Le registre fonctionne comme une table de routage. Il associe une signature de données à un composant d'affichage de type React. La clé d'indexation doit être résolue selon la logique suivante :
    </p>
    <div class="code-box">type RegistryKey = `${string}:${string}:${string}`; // Type:Format:UiOption

export const fieldRegistry = {
  mappings: new Map&lt;string, React.ComponentType&lt;any&gt;&gt;(),
  
  register(key: string, component: React.ComponentType&lt;any&gt;) {
    this.mappings.set(key, component);
  },
  
  resolve(type: string, format?: string, uiOption?: string): React.ComponentType&lt;any&gt; {
    // 1. Recherche par correspondance exacte (Ex: "string:date:picker")
    // 2. Recherche par correspondance intermédiaire (Ex: "string:date")
    // 3. Recherche par correspondance de type de repli (Ex: "string")
    return this.mappings.get(`${type}:${format}:${uiOption}`) 
        || this.mappings.get(`${type}:${format}`) 
        || this.mappings.get(type) 
        || DefaultFallbackComponent;
  }
};</div>

    <h3>4.3 AutoFormBuilder (Moteur de Rendu des Formulaires)</h3>
    <p>
        Le composant principal doit encapsuler l'état du formulaire à l'aide de la bibliothèque <code>@tanstack/react-form</code>. Son architecture interne doit respecter les points suivants :
    </p>
    <ul>
        <li><strong>Gestion de la récursivité :</strong> Si le nœud du schéma en cours d'évaluation est identifié comme un type <code>"object"</code>, le composant doit instancier un sous-groupe visuel de type <code>&lt;fieldset&gt;</code> stylisé avec Tailwind v4 et itérer à nouveau sur les sous-propriétés détectées.</li>
        <li><strong>Tableaux de données :</strong> Si le type est un <code>"array"</code> d'objets, l'interface doit utiliser l'API des listes de champs dynamiques pour permettre l'ajout, la suppression et la réorganisation ordonnée des éléments de l'interface graphique en direct.</li>
        <li><strong>Propriété d'injection personnalisée :</strong> Une prop dédiée nommée <code>overrides</code> doit être directement disponible pour permettre la substitution ponctuelle de composants de saisie à la volée.</li>
    </ul>

    <h3>4.4 AutoTableBuilder (Génération de Tableaux de Données de Masse)</h3>
    <p>
        Ce module automatise la configuration de l'affichage des données tabulaires complexes basées sur <code>@tanstack/react-table</code>.
    </p>
    <ul>
        <li>Le schéma JSON sert à déduire automatiquement la configuration des en-têtes et le format de tri approprié des colonnes à insérer dans le tableau.</li>
        <li>Pour éviter l'affichage de chaînes de caractères brutes illisibles de type <code>[object Object]</code>, chaque sous-objet ou liste complexe doit automatiquement instancier un bouton de contrôle permettant d'ouvrir un composant de type <code>Sheet</code> ou <code>Collapsible</code> contenant une instance enfant imbriquée de <code>AutoTableBuilder</code> configurée pour le sous-schéma cible.</li>
    </ul>

    <h3>4.5 AutoFilterBuilder (Persistance État URL Type-Safe)</h3>
    <p>
        Ce composant génère un panneau de contrôle de filtres basé sur l'analyse dynamique du schéma JSON passé en paramètre. Il s'appuie sur la bibliothèque <code>nuqs</code> pour lier de manière synchronisée chaque champ de filtre à un paramètre d'URL.
    </p>
    <ul>
        <li><strong>Chaînes de caractères :</strong> Liaison avec la fonction native de parsing d'URL <code>parseAsString</code>.</li>
        <li><strong>Numériques :</strong> Conversion automatique et filtrage typé via l'utilisation de <code>parseAsInteger</code>.</li>
        <li><strong>Bouléens et Interrupteurs :</strong> Liaison avec la primitive de décodage d'état <code>parseAsBoolean</code>.</li>
    </ul>

    <h2>5. Stratégie de Maintenance Zéro & Intégration Tailwind v4</h2>
    <p>
        Afin de garantir que le copier-coller de ces différents modules n'entraîne pas de régressions ou des conflits d'intégration complexes lors du déploiement au sein d'applications externes futures, les règles d'implémentation industrielle suivantes sont rendues obligatoires :
    </p>
    
    <h3>1. Autonomie des Classes et Dépendances Visuelles (Tailwind v4)</h3>
    <p>
        Aucune classe CSS arbitraire dépendante d'une configuration globale figée (comme les anciens fichiers <code>tailwind.config.js</code>) ne doit être injectée dans le code source des composants. Le code doit exclusivement utiliser les classes utilitaires standardisées de Tailwind v4 basées sur les variables système CSS globales injectées par défaut (ex: <code>bg-background</code>, <code>text-foreground</code>, <code>border-border</code>).
    </p>
    
    <h3>2. Format Documentaire des Modules (Fichiers Markdown Indépendants)</h3>
    <p>
        Chaque dossier de module doit inclure son propre fichier d'accompagnement au format Markdown (ex: <code>README.md</code>). Ce document doit lister de manière exhaustive l'ensemble des dépendances NPM nécessaires à son exécution immédiate ainsi que des exemples de codes réels documentant l'utilisation des options de surcharge (overrides).
    </p>

    <div class="callout" style="background-color: #fefce8; border-left-color: #ca8a04;">
        <div class="callout-title" style="color: #854d0e;">Règle de Code Cruciale</div>
        Afin d'éviter tout couplage strict destructeur, aucun import croisé (cross-import) de composants ne doit avoir lieu d'un dossier de composant à un autre (par exemple, interdiction absolue d'importer un élément de <code>AutoFormBuilder</code> à l'intérieur du code de <code>AutoTableBuilder</code>).
    </div>

</body>
</html>
"""

# S'assurer que le dossier de sortie existe
os.makedirs("output", exist_ok=True)
html_path = "output/cahier_des_charges.html"
pdf_path = "output/cahier_des_charges_json_schema_toolkit.pdf"

# Écrire le contenu HTML
with open(html_path, "w", encoding="utf-8") as f:
    f.write(html_content)

# Convertir le HTML en PDF en utilisant WeasyPrint
from weasyprint import HTML
HTML(html_path).write_pdf(pdf_path)
print(f"PDF généré avec succès à l'emplacement : {pdf_path}")