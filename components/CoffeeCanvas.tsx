"use client";

import { useRef, useEffect, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";

const FRAME_COUNT = 174;

interface CoffeeCanvasProps {
  progress: MotionValue<number>;
}

export default function CoffeeCanvas({ progress }: CoffeeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload all images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
        
        img.onload = () => {
            loadedCount++;
            if (loadedCount === FRAME_COUNT) {
                setImages(loadedImages);
            }
        };
        img.onerror = () => {
             console.error(`Failed to load frame ${paddedIndex}`);
             // ensure we still increment to avoid infinite wait if one fails
             loadedCount++;
             if (loadedCount === FRAME_COUNT) {
                setImages(loadedImages);
             }
        };
        loadedImages.push(img);
    }
  }, []);

  const renderFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    
    const img = images[index - 1];
    if (img && img.complete && img.naturalHeight !== 0) {
      const canvas = canvasRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  useMotionValueEvent(progress, "change", (latest) => {
    if (images.length === 0) return;
    const frameIndex = Math.max(1, Math.min(FRAME_COUNT, Math.round(latest * (FRAME_COUNT - 1)) + 1));
    renderFrame(frameIndex);
  });

  // Handle Resize and Initial Render
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
        
        if (images.length > 0) {
          const currentProgress = progress.get();
          const frameIndex = Math.max(1, Math.min(FRAME_COUNT, Math.round(currentProgress * (FRAME_COUNT - 1)) + 1));
          renderFrame(frameIndex);
        }
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, progress]);

  return (
    <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 bg-black w-full h-full object-cover" 
    />
  );
}
