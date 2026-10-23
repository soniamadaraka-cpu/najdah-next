import type { Lang } from './config'
import { en, type Dict } from './en'
import { tr } from './tr'
import { ar } from './ar'

export const dicts: Record<Lang, Dict> = { en, tr, ar }
