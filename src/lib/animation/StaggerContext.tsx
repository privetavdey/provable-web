"use client";

import React, { createContext, useContext, useRef, useCallback } from "react";

interface ElementPosition {
  id: string;
  x: number;
  y: number;
  staggerDelay: number;
  groupId: string;
}

interface StaggerContextType {
  updateElementPosition: (
    elementId: string,
    x: number,
    y: number,
    groupThreshold: number,
    staggerAmount: number
  ) => void;
  getElementStaggerInfo: (elementId: string) => ElementPosition | null;
  removeElement: (elementId: string) => void;
  getGroupElements: (groupId: string) => ElementPosition[];
}

const StaggerContext = createContext<StaggerContextType | null>(null);

interface StaggerProviderProps {
  children: React.ReactNode;
}

export function StaggerProvider({ children }: StaggerProviderProps) {
  const elementsRef = useRef<Map<string, ElementPosition>>(new Map());

  const updateElementPosition = useCallback(
    (
      elementId: string,
      x: number,
      y: number,
      groupThreshold: number,
      staggerAmount: number
    ) => {
      // Update element position
      elementsRef.current.set(elementId, {
        id: elementId,
        x,
        y,
        staggerDelay: 0, // Will be calculated below
        groupId: "", // Will be calculated below
      });

      // Recalculate all groups
      recalculateGroups(groupThreshold, staggerAmount);
    },
    []
  );

  const recalculateGroups = useCallback(
    (groupThreshold: number, staggerAmount: number) => {
      const elements = Array.from(elementsRef.current.values());

      if (elements.length === 0) return;

      // Sort elements by Y position first, then by X position
      elements.sort((a, b) => {
        const yDiff = a.y - b.y;
        if (Math.abs(yDiff) < 1) {
          // If Y positions are essentially the same, sort by X
          return a.x - b.x;
        }
        return yDiff;
      });

      // Group elements that are on the same horizontal line (within threshold)
      const groups: ElementPosition[][] = [];
      let currentGroup: ElementPosition[] = [elements[0]];

      for (let i = 1; i < elements.length; i++) {
        const currentElement = elements[i];
        const firstElementInGroup = currentGroup[0];

        // Check if current element is within threshold of the first element in the group
        // This ensures all elements in a group are within threshold of each other
        if (
          Math.abs(currentElement.y - firstElementInGroup.y) <= groupThreshold
        ) {
          // Add to current group
          currentGroup.push(currentElement);
        } else {
          // Start new group
          groups.push(currentGroup);
          currentGroup = [currentElement];
        }
      }

      // Add the last group
      groups.push(currentGroup);

      // Assign group IDs and stagger delays
      groups.forEach((group, groupIndex) => {
        const groupId = `group-${groupIndex}`;

        // Sort elements within each group by X position for left-to-right staggering
        group.sort((a, b) => a.x - b.x);

        group.forEach((element, elementIndex) => {
          const staggerDelay = elementIndex * staggerAmount;

          elementsRef.current.set(element.id, {
            ...element,
            staggerDelay,
            groupId,
          });
        });
      });
    },
    []
  );

  const getElementStaggerInfo = useCallback(
    (elementId: string): ElementPosition | null => {
      return elementsRef.current.get(elementId) || null;
    },
    []
  );

  const removeElement = useCallback((elementId: string) => {
    elementsRef.current.delete(elementId);
  }, []);

  const getGroupElements = useCallback((groupId: string): ElementPosition[] => {
    return Array.from(elementsRef.current.values()).filter(
      (element) => element.groupId === groupId
    );
  }, []);

  const contextValue: StaggerContextType = {
    updateElementPosition,
    getElementStaggerInfo,
    removeElement,
    getGroupElements,
  };

  return (
    <StaggerContext.Provider value={contextValue}>
      {children}
    </StaggerContext.Provider>
  );
}

export { StaggerContext };
