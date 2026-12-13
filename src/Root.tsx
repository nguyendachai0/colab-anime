// Register the anime-scenes compositions. Merge these <Composition>s into your project's src/Root.tsx
// (or use this file as src/Root.tsx in a fresh Remotion project).
import React from 'react';
import {Composition} from 'remotion';
import {Hillside, HILLSIDE_SEC} from './anime/hillside/Hillside';
import {Forest, FOREST_SEC} from './anime/forest/Forest';
import {TreeSpecies} from './anime/tree/TreeSpecies';
import {WindClip, WIND_CLIPS} from './anime/WindScene';

// true = mức thấp nhất cho máy yếu (320x180 @ 5fps) | false = xuất video nét (1920x1080 @ 30fps)
const ULTRA_LOW = false;
const FPS = ULTRA_LOW ? 5 : 30;
const W = ULTRA_LOW ? 320 : 1920;
const H = ULTRA_LOW ? 180 : 1080;

export const RemotionRoot: React.FC = () => (
  <>
    {/* the full scene: Windy Hillside Overlook, 24 s with a slow camera glide */}
    <Composition id="Hillside-move" component={Hillside} defaultProps={{}} durationInFrames={Math.round(HILLSIDE_SEC * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Hillside-still" component={Hillside} defaultProps={{at: 7.6, opts: {}}} durationInFrames={1} fps={FPS} width={W} height={H} />
    {/* a smaller meadow with fence and poles */}
    {(['still', 'move'] as const).map((m) => (
      <Composition key={m} id={`AnimeForest-${m}`} component={Forest} defaultProps={{mode: m}} durationInFrames={m === 'move' ? Math.round(FOREST_SEC * FPS) : 1} fps={FPS} width={ULTRA_LOW ? 320 : 1280} height={ULTRA_LOW ? 180 : 720} />
    ))}
    {/* species sheets: check a new species next to the others */}
    {[0, 1].map((pg) => <Composition key={`sp${pg}`} id={`AnimeTreeSpecies-${pg}`} component={TreeSpecies} defaultProps={{page: pg, seed: 0}} durationInFrames={1} fps={FPS} width={W} height={H} />)}
    {/* single trees and small scenes in the wind */}
    {Object.entries(WIND_CLIPS).map(([k, v]) => <Composition key={k} id={`WindScene-${k}`} component={WindClip} defaultProps={v.p} durationInFrames={Math.max(1, Math.round(v.sec * FPS))} fps={FPS} width={W} height={H} />)}
  </>
);