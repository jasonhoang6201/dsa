import { bfsPath } from './bfs'
import type { PathFindingRunner } from '../types'

export const pathfindingAlgorithms: Record<string, PathFindingRunner> = {
  matrixBfs: bfsPath,
}
