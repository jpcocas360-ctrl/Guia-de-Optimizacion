/// <reference types="astro/client" />
import type { Sesion } from './lib/auth';

declare global {
  namespace App {
    interface Locals {
      sesion?: Sesion;
    }
  }
}

export {};
