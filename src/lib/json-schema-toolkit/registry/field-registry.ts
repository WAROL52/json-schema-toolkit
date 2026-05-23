// =============================================================================
// Field Registry — Moteur de mapping UI
// =============================================================================
import type { FieldMeta } from "../core/types";
import type { FieldComponent, RegistryEntry, RegistrySelector } from "./types";

export class FieldRegistry {
	private entries: RegistryEntry[] = [];
	private db: Map<string, RegistryEntry> = new Map();
	private fallbackComponent: FieldComponent | null = null;

	/**
	 * Enregistre un composant pour un sélecteur donné.
	 */
	register<T extends FieldComponent>(
		selector: RegistrySelector,
		component: T,
		priority = 0,
	): void {
		this.entries.push({ selector, component, priority });
		// Trier par priorité décroissante
		this.entries.sort((a, b) => b.priority - a.priority);
		const key = JSON.stringify([selector.type, selector.format, selector.widget])
		this.db.set(key, { selector, component, priority })
	}

	/**
	 * Définit le composant par défaut si aucun match n'est trouvé.
	 */
	setFallback(component: FieldComponent): void {
		this.fallbackComponent = component;
	}

	static selectorKeys(selector: RegistrySelector) {
		return [
			JSON.stringify([selector.type, selector.format, selector.widget])
		]
	}

	/**
	 * Trouve le composant le plus approprié pour un champ donné.
	 */
	resolve(field: FieldMeta): FieldComponent {
		const { type, format, uiWidget: widget } = field;

		const keys = FieldRegistry.selectorKeys({ type, format, widget })

		for (const key of keys) {
			const entry = this.db.get(key)
			if (entry) return entry.component;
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
