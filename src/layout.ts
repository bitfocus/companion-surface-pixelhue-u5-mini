import type { OpenDeviceResult } from './types.js'
import { BUTTON_SIZE, GRID_COLS, GRID_ROWS } from './constants.js'

const CONTROL_ID_PATTERN = /^(\d+)\/(\d+)$/

/**
 * Companion 5.1+ validates layout control ids against ^[a-zA-Z0-9-/]+$.
 * Canonical form is row/column, matching the surface-layout schema.
 */
export function makeControlId(column: number, row: number): string {
	return `${row}/${column}`
}

export function parseControlId(controlId: string): { column: number; row: number } | null {
	const match = CONTROL_ID_PATTERN.exec(controlId)
	if (!match) return null
	return { row: Number(match[1]), column: Number(match[2]) }
}

/**
 * Build the default surface layout:
 * map each key to (column, row) coordinates and set the default bitmap size.
 */
export function buildSurfaceLayout(): OpenDeviceResult['surfaceLayout'] {
	const controls: Record<string, { column: number; row: number }> = {}

	for (let row = 0; row < GRID_ROWS; row++) {
		for (let col = 0; col < GRID_COLS; col++) {
			controls[makeControlId(col, row)] = { column: col, row }
		}
	}

	return {
		controls,
		stylePresets: {
			default: {
				bitmap: { format: 'rgba', w: BUTTON_SIZE, h: BUTTON_SIZE },
			},
		},
	}
}

export const DEFAULT_SURFACE_LAYOUT = buildSurfaceLayout()
