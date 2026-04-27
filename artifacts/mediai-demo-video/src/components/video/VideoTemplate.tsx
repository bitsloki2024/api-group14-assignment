import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';
import { Scene6 } from './video_scenes/Scene6';
import { Scene7 } from './video_scenes/Scene7';

export const SCENE_DURATIONS: Record<string, number> = { 
  hero: 5000, 
  problem: 5000, 
  dashboard: 6000, 
  nlpTasks: 8000, 
  rag: 6000,
  finetuning: 5000,
  outro: 4000 
};

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  hero: Scene1,
  problem: Scene2,
  dashboard: Scene3,
  nlpTasks: Scene4,
  rag: Scene5,
  finetuning: Scene6,
  outro: Scene7,
};

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  const orbitX = ['-20%', '80%', '40%', '-10%', '50%', '10%', '-20%'];
  const orbitY = ['-10%', '60%', '20%', '80%', '-20%', '50%', '-10%'];
  const orbitScale = [1, 1.2, 0.8, 1.5, 0.9, 1.1, 1];
  const orbitOpacity = [0.3, 0.4, 0.2, 0.4, 0.3, 0.5, 0.3];
  const tealX = ['60%', '-10%', '80%', '20%', '-20%', '70%', '60%'];
  const tealY = ['70%', '10%', '80%', '-10%', '60%', '20%', '70%'];
  const tealScale = [0.8, 1.5, 1, 1.2, 0.9, 1.3, 0.8];
  const tealOpacity = [0.2, 0.3, 0.4, 0.2, 0.4, 0.3, 0.2];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a1628] text-white">
      {/* Persistent Background Loop */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <video 
          src={`${import.meta.env.BASE_URL}videos/hero-bg.mp4`}
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[#0a1628]/70 backdrop-blur-sm" />
      </div>

      {/* Ambient glowing orbs */}
      <motion.div
        className="absolute w-[50vw] h-[50vw] rounded-full blur-[100px] z-0"
        style={{ background: 'radial-gradient(circle, #0d4a6b, transparent)' }}
        animate={{
          x: orbitX[sceneIndex] ?? '-20%',
          y: orbitY[sceneIndex] ?? '-10%',
          scale: orbitScale[sceneIndex] ?? 1,
          opacity: orbitOpacity[sceneIndex] ?? 0.3,
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[40vw] h-[40vw] rounded-full blur-[80px] z-0"
        style={{ background: 'radial-gradient(circle, #14b8a6, transparent)' }}
        animate={{
          x: tealX[sceneIndex] ?? '60%',
          y: tealY[sceneIndex] ?? '70%',
          scale: tealScale[sceneIndex] ?? 0.8,
          opacity: tealOpacity[sceneIndex] ?? 0.2,
        }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
      />

      {/* Main Content Area */}
      <AnimatePresence initial={false} mode="wait">
        {SceneComponent && <SceneComponent key={currentSceneKey} />}
      </AnimatePresence>
    </div>
  );
}
