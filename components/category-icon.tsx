import {
  Boxes,
  Droplets,
  House,
  Paintbrush,
  TreePine,
  Wrench,
  Zap,
} from "lucide-react";
import type { CategoriaId } from "@/lib/types";

export const ICONES_CATEGORIA: Record<CategoriaId, typeof Boxes> = {
  basicos: Boxes,
  eletrica: Zap,
  hidraulica: Droplets,
  tintas: Paintbrush,
  ferragens: Wrench,
  madeira: TreePine,
  telhas: House,
};
