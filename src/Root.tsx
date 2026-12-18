import React from "react";
import {Composition, Sequence} from "remotion";
import sceneScript from "../script/scenes.json";
import audioDurations from "../audio-durations.json";
import {BatteryScene} from "./components/BatteryScene";
import type {AudioSceneDuration, SceneScript} from "./types";

const scenes = sceneScript.scenes as SceneScript[];
const durations = audioDurations.scenes as AudioSceneDuration[];

const durationFor = (id: string) => {
  const duration = durations.find((item) => item.id === id);
  if (!duration) {
    throw new Error(`No measured audio duration found for scene "${id}". Run npm run audio.`);
  }
  return duration;
};

const totalFrames = scenes.reduce((total, scene) => total + durationFor(scene.id).frames, 0);

const BatteryHealthMotion: React.FC = () => {
  let from = 0;
  return (
    <>
      {scenes.map((scene, sceneIndex) => {
        const audio = durationFor(scene.id);
        const start = from;
        from += audio.frames;
        return (
          <Sequence durationInFrames={audio.frames} from={start} key={scene.id} name={scene.id}>
            <BatteryScene audio={audio} scene={scene} sceneCount={scenes.length} sceneIndex={sceneIndex} />
          </Sequence>
        );
      })}
    </>
  );
};

export const Root: React.FC = () => (
  <Composition
    component={BatteryHealthMotion}
    durationInFrames={totalFrames}
    fps={30}
    height={1920}
    id="BatteryHealthMotion"
    width={1080}
  />
);
