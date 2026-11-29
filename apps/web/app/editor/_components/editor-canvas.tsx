'use client';

import { useEffect, useRef, type DragEvent, type MouseEvent, type PointerEvent } from 'react';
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
import { firstImageFile } from '@/lib/editor/image-file.util';
import type { Gesture, Point } from '@/types/editor.types';
import { TextEditOverlay } from './text-edit-overlay';

interface EditorCanvasProps {
  readonly onDropImage?: (file: File, at: Point) => void;
}

export function EditorCanvas({ onDropImage }: EditorCanvasProps) {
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
    let fontsSettled = false;
    let frame = 0;
    const invalidate = () => {
      needsDraw = true;
    };
    const images = new ImageCache(invalidate);
    const unsubscribe = store.subscribe(invalidate);
    const observer = new ResizeObserver(invalidate);
    observer.observe(canvas);
    const settleFonts = () => {
      fontsSettled = true;
      invalidate();
    };
    loadEditorFonts().then(settleFonts, settleFonts);

    const tick = () => {
      if (needsDraw && fontsSettled) {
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

  const handleDoubleClick = (event: MouseEvent<HTMLCanvasElement>) => {
    if (previewing) return;
    const state = store.getState();
    const point = scenePoint(event.currentTarget, state.scene.width, event.nativeEvent);
    const id = hitTestLayer(state.scene, point);
    if (id) state.startEditing(id);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (!onDropImage || !event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    const file = firstImageFile(event.dataTransfer.files);
    const canvas = canvasRef.current;
    if (!onDropImage || !file || !canvas) return;
    event.preventDefault();
    onDropImage(file, scenePoint(canvas, store.getState().scene.width, event.nativeEvent));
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
    <div
      className="relative w-full max-w-[1200px] [container-type:inline-size]"
      style={{ aspectRatio: `${width} / ${height}` }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <canvas
        ref={canvasRef}
        aria-label="Card canvas"
        data-testid="editor-canvas"
        className="absolute inset-0 block h-full w-full rounded-md shadow-2xl shadow-black/40 touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishGesture}
        onPointerCancel={finishGesture}
        onPointerLeave={() => store.getState().hover(null)}
        onDoubleClick={handleDoubleClick}
      />
      <TextEditOverlay />
    </div>
  );
}
