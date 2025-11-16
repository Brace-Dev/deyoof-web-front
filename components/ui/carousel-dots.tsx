import React, { useState, useCallback } from "react";
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- TYPE DEFINITIONS FOR A BETTER DX ---
interface CarouselDotsProps {
  /** Array of snap points (e.g., [0, 1, 2, 3]) from emblaApi.scrollSnapList(). */
  scrollSnaps: number[];
  /** The index of the currently active slide. */
  selectedIndex: number;
  /** Function to scroll the carousel to a specific index. */
  onDotClick: (index: number) => void;
}

interface MockEmblaApi {
  selectedIndex: number;
  scrollSnaps: number[];
  scrollTo: (index: number) => void;
  next: () => void;
  prev: () => void;
}
// --- END TYPE DEFINITIONS ---

/**
 * Reusable Carousel Dots Component
 *
 * This component is designed to be paired with a carousel powered by the Embla Carousel library,
 * which is used by the Shadcn/UI Carousel component.
 */
const CarouselDots = ({
  scrollSnaps,
  selectedIndex,
  onDotClick,
}: CarouselDotsProps) => {
  if (!scrollSnaps || scrollSnaps.length === 0) return null;

  return (
    <div className="flex justify-center space-x-2 p-4 mt-4">
      {scrollSnaps.map((_, index) => (
        <button
          key={index}
          className={`
            w-3 h-0.5 rounded-full transition-all duration-300 ease-in-out
            ${
              index === selectedIndex
                ? "bg-indigo-800 w-10" // Active dot style: wider and darker
                : "bg-indigo-300 hover:bg-indigo-400" // Inactive dot style
            }
          `}
          onClick={() => onDotClick(index)}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

// --- Demo/App Component to illustrate usage ---

// Mock data for the carousel slides
// const CAROUSEL_SLIDES = [
//   { id: 1, color: 'bg-red-400', text: 'Slide 1' },
//   { id: 2, color: 'bg-orange-400', text: 'Slide 2' },
//   { id: 3, color: 'bg-yellow-400', text: 'Slide 3' },
//   { id: 4, color: 'bg-green-400', text: 'Slide 4' },
//   { id: 5, color: 'bg-blue-400', text: 'Slide 5' },
// ];

/**
 * This function simulates the core state management you would typically get from Embla/Shadcn API
 */
const useMockEmblaApi = (count: number): MockEmblaApi => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Simulates emblaApi.scrollSnapList()
  const scrollSnaps = Array.from({ length: count }, (_, i) => i);

  // Simulates emblaApi.scrollTo(index)
  const scrollTo = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const next = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Public API structure similar to what you'd use with CarouselDots
  return {
    selectedIndex,
    scrollSnaps,
    scrollTo,
    next,
    prev,
  };
};

export { CarouselDots, useMockEmblaApi };
