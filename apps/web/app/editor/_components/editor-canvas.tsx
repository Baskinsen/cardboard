'use client';

import { useEffect, useRef, type PointerEvent } from 'react';
import {
  HANDLE_CURSORS,
  HANDLE_SIZE_PX,
  MIN_LAYER_SIZE,
  SNAP_THRESHOLD_PX,
} from '@/constants/editor.constants';
import { useEditorStore, useEditorStoreApi } from '@/hooks/use-editor-store';
import { moveBox, resizeBox, roundBox } from '@/lib/editor/box.util';
import { loadEditorFonts } from '@/lib/editor/fonts.util';
import { hitTestHandle, hitTestLayer } from '@/lib/editor/hit-test.util';
import { ImageCache } from '@/lib/editor/image-cache';
import { scenePoint, sceneUnit } from '@/lib/editor/pointer.util';
import { renderFrame } from '@/lib/editor/render-frame.util';
import { findLayer } from '@/lib/editor/scene-edit.util';
import { snapMove, snapResize, snapTargets } from '@/lib/editor/snap.util';
import type { Gesture } from '@/types/editor.types';

export function EditorCanvas() {
  const store = useEditorStoreApi();
  const width = useEditorStore((state) => state.scene.width);
  const height = useEditorStore((state) => state.scene.height);
  const previewing = useEditorStore((state) => state.previewing);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gestureRef = useRef<Gesture | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let needsDraw = true;
    let frame = 0;
    const invalidate = () => {
      needsDraw = true;
    };
    const images = new ImageCache(invalidate);
    const unsubscribe = store.subscribe(invalidate);
    const observer = new ResizeObserver(invalidate);
    observer.observe(canvas);
    loadEditorFonts().then(invalidate, invalidate);

    const tick = () => {
      if (needsDraw) {
        needsDraw = false;
        renderFrame(canvas, ctx, store.getState(), images);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      unsubscribe();
      observer.disconnect();
    };
  }, [store]);

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (previewing || event.button !== 0) return;
    const canvas = event.currentTarget;
    const state = store.getState();
    const { scene } = state;
    const point = scenePoint(canvas, scene.width, event.nativeEvent);
    const unit = sceneUnit(canvas, scene.width);
    const selected = findLayer(scene, state.selectedId);
    const handle = selected ? hitTestHandle(selected, point, HANDLE_SIZE_PX * unit) : null;

    if (selected && handle) {
      gestureRef.current = {
        kind: 'resize',
        layerId: selected.id,
        handle,
        origin: point,
        startBox: selected,
        targets: snapTargets(scene, selected.id),
      };
    } else {
      const id = hitTestLayer(scene, point);
      state.select(id);
      const layer = findLayer(scene, id);
      gestureRef.current = layer
        ? {
            kind: 'move',
            layerId: layer.id,
            origin: point,
            startBox: layer,
            targets: snapTargets(scene, layer.id),
          }
        : null;
    }

    if (gestureRef.current) {
      state.beginGesture();
      canvas.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (previewing) return;
    const canvas = event.currentTarget;
    const state = store.getState();
    const { scene } = state;
    const point = scenePoint(canvas, scene.width, event.nativeEvent);
    const unit = sceneUnit(canvas, scene.width);
    const gesture = gestureRef.current;

    if (!gesture) {
      const selected = findLayer(scene, state.selectedId);
      const handle = selected ? hitTestHandle(selected, point, HANDLE_SIZE_PX * unit) : null;
      const hit = hitTestLayer(scene, point);
      canvas.style.cursor = handle ? HANDLE_CURSORS[handle] : hit ? 'move' : 'default';
      state.hover(hit);
      return;
    }

    const dx = point.x - gesture.origin.x;
    const dy = point.y - gesture.origin.y;
    const threshold = event.altKey ? 0 : SNAP_THRESHOLD_PX * unit;
    const result =
      gesture.kind === 'move'
        ? snapMove(moveBox(gesture.startBox, dx, dy), gesture.targets, threshold)
        : snapResize(
            resizeBox(gesture.startBox, gesture.handle, dx, dy, MIN_LAYER_SIZE),
            gesture.handle,
            gesture.targets,
            threshold,
            MIN_LAYER_SIZE,
          );
    state.updateGesture(gesture.layerId, roundBox(result.box), result.guides);
  };

  const finishGesture = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!gestureRef.current) return;
    gestureRef.current = null;
    store.getState().endGesture();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      aria-label="Card canvas"
      data-testid="editor-canvas"
      className="block w-full max-w-[1200px] rounded-md shadow-2xl shadow-black/40 touch-none"
      style={{ aspectRatio: `${width} / ${height}` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishGesture}
      onPointerCancel={finishGesture}
      onPointerLeave={() => store.getState().hover(null)}
    />
  );
}
