export interface InfoRecord {
  [key: string]: string | number
}

export interface StandardSkiAreaInfo {
  liftInfo: InfoRecord
  snowInfo: InfoRecord
}

export interface CopperSnowReport {
  amount?: string | number
  computed?: Record<string, string | number>
}

export interface CopperLiftReport {
  name: string
  hours: string
  status: string
}

export interface CopperTrailSector {
  name: string
}

export interface CopperTrailReport {
  name: string
  status: string
  difficulty: string
  season: string
  sector: CopperTrailSector
}

export interface CopperSkiAreaInfo {
  liftReports: CopperLiftReport[] | null
  snowReports: CopperSnowReport[] | null
  trailReports: CopperTrailReport[] | null
}

export interface SkiAreaInfo extends Partial<StandardSkiAreaInfo>, Partial<CopperSkiAreaInfo> {}

export interface SkiAreaFilterEntry {
  name: string
  data?: SkiAreaInfo
}

export interface SkiAreaFilterMap {
  [key: string]: SkiAreaFilterEntry
}

export interface FilterValueFn {
  (value: string | number | undefined): boolean
}

export interface ParseHtmlOptions {
  html: string
}

export interface FetchDynamicHtmlOptions {
  url: string
  waitUntilSelector: string
}

export interface FetchDataOptions {
  signal: AbortSignal
}
