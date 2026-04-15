/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GameOption {
  text: string;
  nextScene: string;
}

export interface GameScene {
  id: string;
  description: string;
  options: GameOption[];
  image?: string;
}

export interface GameData {
  startSceneId: string;
  scenes: Record<string, GameScene>;
}
