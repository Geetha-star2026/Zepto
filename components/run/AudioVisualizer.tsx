"use client";

import { useMemo } from "react";

type AudioVisualizerProps = {
  amplitudeData: number[];
  isActive: boolean;
};

const BAR_COUNT = 32;

export function AudioVisualizer({
  amplitudeData,
  isActive,
}: AudioVisualizerProps) {
  const bars = useMemo(() => {
    if (!amplitudeData.length) return new Array(BAR_COUNT).fill(4);
    const step = Math.floor(amplitudeData.length / BAR_COUNT);
    const result: number[] = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      const val = amplitudeData[i * step] ?? 0;
      result.push(Math.max(4, (val / 255) * 100));
    }
    return result;
  }, [amplitudeData]);

  return (
    <div className="flex items-end justify-center gap-[3px] h-[120px]">
      {bars.map((height, i) => (
        <div
          key={i}
          className="rounded-full transition-[height] duration-75"
          style={{
            width: 6,
            height: isActive ? `${height}%` : "4%",
            background: isActive
              ? `rgba(255, 255, 255, ${0.4 + (height / 100) * 0.6})`
              : "rgba(255, 255, 255, 0.2)",
          }}
        />
      ))}
    </div>
  );
}
