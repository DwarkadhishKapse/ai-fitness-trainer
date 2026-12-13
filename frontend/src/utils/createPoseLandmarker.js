import { FilesetResolver, PoseLandmarker } from "@mediapipe/tasks-vision";
import simdLoader from "@mediapipe/tasks-vision/vision_wasm_internal.js?url";
import simdBinary from "@mediapipe/tasks-vision/vision_wasm_internal.wasm?url";
import basicLoader from "@mediapipe/tasks-vision/vision_wasm_nosimd_internal.js?url";
import basicBinary from "@mediapipe/tasks-vision/vision_wasm_nosimd_internal.wasm?url";

export async function createPoseLandmarker() {
  const supportsSimd = await FilesetResolver.isSimdSupported();
  const vision = {
    wasmLoaderPath: supportsSimd ? simdLoader : basicLoader,
    wasmBinaryPath: supportsSimd ? simdBinary : basicBinary,
  };

  const options = {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task",
    },
    runningMode: "VIDEO",
    numPoses: 1,
  };

  return PoseLandmarker.createFromOptions(vision, {
    ...options,
    baseOptions: { ...options.baseOptions, delegate: "GPU" },
  }).catch(() => PoseLandmarker.createFromOptions(vision, options));
}
