import type { ResizeHandle } from '@/types/editor.types';

export const HISTORY_LIMIT = 100;

export const SNAP_THRESHOLD_PX = 6;

export const HANDLE_SIZE_PX = 10;

export const MIN_LAYER_SIZE = 8;

export const NUDGE_STEP = 1;

export const NUDGE_STEP_LARGE = 10;

export const RESIZE_HANDLES: readonly ResizeHandle[] = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];

export const HANDLE_CURSORS: Readonly<Record<ResizeHandle, string>> = {
  nw: 'nwse-resize',
  se: 'nwse-resize',
  ne: 'nesw-resize',
  sw: 'nesw-resize',
  n: 'ns-resize',
  s: 'ns-resize',
  e: 'ew-resize',
  w: 'ew-resize',
};

export const SELECTION_COLOR = '#38bdf8';

export const HOVER_COLOR = 'rgba(56, 189, 248, 0.6)';

export const GUIDE_COLOR = '#f472b6';

export const FIELD_TAG_COLOR = '#fbbf24';

export const FIELD_TAG_TEXT_COLOR = '#1c1917';

export const EMPTY_IMAGE_COLOR = 'rgba(148, 163, 184, 0.9)';
