import { Injectable } from '@nestjs/common';
import { drawScene } from '@cardboard/scene/draw';
import { parseScene } from '@cardboard/scene/parse';
import type {
  PlaceholderValues,
  Scene,
  SceneContext,
} from '@cardboard/scene/types';
import { type Canvas, createCanvas, type Image } from '@napi-rs/canvas';
import {
  RENDER_CHECK_SCENE,
  RENDER_CHECK_VALUES,
} from '../common/constants/render-check.constants.js';
import { FontsService } from '../fonts/fonts.service.js';

@Injectable()
export class RenderService {
  constructor(private readonly fonts: FontsService) {}

  renderPng(
    scene: Scene,
    values: PlaceholderValues,
    images: ReadonlyMap<string, Image | Canvas>,
  ): Buffer {
    const canvas = createCanvas(scene.width, scene.height);
    const ctx: SceneContext<Image | Canvas> = canvas.getContext('2d');
    drawScene(ctx, scene, { values, images });
    return canvas.toBuffer('image/png');
  }

  renderCheck(): Buffer {
    return this.renderPng(
      parseScene(RENDER_CHECK_SCENE),
      RENDER_CHECK_VALUES,
      new Map(),
    );
  }
}
