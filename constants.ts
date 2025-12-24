
import * as THREE from 'three';

export const COLORS = {
  EMERALD_DEEP: '#043927',
  EMERALD_LIGHT: '#065535',
  GOLD_TRUMP: '#D4AF37',
  GOLD_BRIGHT: '#FFD700',
  ROSE_GOLD: '#E6BE8A',
  SOFT_PINK: '#FFB6C1',
  GIFT_RED: '#8B0000',
  GIFT_BLUE: '#002366',
  GIFT_PURPLE: '#4B0082',
  GIFT_SILVER: '#C0C0C0',
  GIFT_ROSE_GOLD: '#B76E79',
  GIFT_CHAMPAGNE: '#F7E7CE',
  GIFT_ROYAL_BLUE: '#003366',
  GIFT_PLATINUM: '#E5E4E2',
  LUXURY_BLACK: '#050505',
  SNOW_WHITE: '#FFFFFF',
};

export const TREE_CONFIG = {
  HEIGHT: 12,
  RADIUS: 5,
  PARTICLE_COUNT: 45000,
  ORNAMENT_COUNT: 1400,
  INNER_GLOW_COUNT: 1000,
  CHAOS_RADIUS: 20,
};

export const SNOW_CONFIG = {
  COUNT: 8000,
  BOUNDS_X: 40,
  BOUNDS_Y: 30,
  BOUNDS_Z: 40,
  MIN_SPEED: 0.05,
  MAX_SPEED: 0.15,
};

/**
 * Generates a position on a conic surface.
 * @param frontOnly If true, restricts the angle to the front half (+Z) for visibility.
 */
export const generateConicPosition = (height: number, maxRadius: number, frontOnly: boolean = false) => {
  // Use a power function to spread Y more evenly across the surface area
  // (otherwise they cluster at the thin top)
  const y = Math.pow(Math.random(), 0.7) * height;
  const radiusAtY = (1 - y / height) * maxRadius;
  
  // Angle logic:
  // Camera is at [0, 5, 25], looking at origin.
  // Front face is roughly theta in [0, PI] for Z > 0.
  // We add a small margin to prevent photos from being exactly at the edge.
  const margin = 0.2;
  const angle = frontOnly 
    ? (margin + Math.random() * (Math.PI - margin * 2))
    : (Math.random() * Math.PI * 2);
  
  // Photos sit slightly outside the foliage (1.05 factor)
  const radialFactor = frontOnly ? 1.05 : Math.sqrt(Math.random()); 
  const r = radialFactor * radiusAtY;

  return new THREE.Vector3(
    Math.cos(angle) * r,
    y - height / 2,
    Math.sin(angle) * r
  );
};

export const generateSphericalPosition = (radius: number) => {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const r = radius * Math.cbrt(Math.random());

  return new THREE.Vector3(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi)
  );
};
