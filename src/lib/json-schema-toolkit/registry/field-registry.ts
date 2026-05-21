// =============================================================================
// Field Registry — Moteur de mapping UI
// =============================================================================
import type { FieldMeta } from "../core/types";
import type { FieldComponent, RegistryEntry, RegistrySelector } from "./types";

export class FieldRegistry {
  private entries: RegistryEntry[] = [];
  private fallbackComponent: FieldComponent | null = null;

  /**
   * Enregistre un composant pour un sélecteur donné.
   */
  register(
    selector: RegistrySelector,
    component: FieldComponent,
    priority = 0,
  ): void {
    this.entries.push({ selector, component, priority });
    // Trier par priorité décroissante
    this.entries.sort((a, b) => b.priority - a.priority);
  }

  /**
   * Définit le composant par défaut si aucun match n'est trouvé.
   */
  setFallback(component: FieldComponent): void {
    this.fallbackComponent = component;
  }

  /**
   * Trouve le composant le plus approprié pour un champ donné.
   */
  resolve(field: FieldMeta): FieldComponent {
    const { type, format, uiWidget: widget } = field;

    for (const entry of this.entries) {
      const { selector } = entry;

      // Un sélecteur vide ne match rien de spécifique
      if (!selector.type && !selector.format && !selector.widget) continue;

      let matches = true;

      if (selector.widget && selector.widget !== widget) matches = false;
      if (selector.format && selector.format !== format) matches = false;
      if (selector.type && selector.type !== type) matches = false;

      if (matches) return entry.component;
    }

    if (this.fallbackComponent) return this.fallbackComponent;

    throw new Error(
      `Aucun composant enregistré pour le champ "${field.path}" (${type}:${format ?? "none"})`,
    );
  }

  /**
   * Vide le registre.
   */
  clear(): void {
    this.entries = [];
    this.fallbackComponent = null;
  }
}

/**
 * Instance globale par défaut.
 */
export const defaultRegistry = new FieldRegistry();
