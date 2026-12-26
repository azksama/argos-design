/** Argos Design extension API v1. Type information only. No imports are needed in QuickJS. */
declare namespace Argos {
  type Json = string | number | boolean | null | Json[] | { [key: string]: Json }
  type ID = string
  type Position = { x: number; y: number }
  type Bounds = Position & { width: number; height: number; rotation: number }
  type FileInput = { name: string; mime: string; size: number; base64: string; text?: string }
  type FileOutput = { name: string } & ({ text: string } | { base64: string })
  type Field = number | string | boolean | FileInput
  type LayerType = "page" | "group" | "frame" | "variants" | "ref" | "text" | "note" | "icon" |
    "line" | "ellipse" | "rectangle" | "polygon" | "path" | "connection" | "script" | "browser" | "context" | "prompt"
  interface LayerData {
    type: LayerType
    id?: ID
    name?: string
    x?: number
    y?: number
    width?: number | string
    height?: number | string
    rotation?: number
    opacity?: number | string
    content?: Json
    fill?: Json
    children?: LayerData[]
    [property: string]: unknown
  }
  interface Layer extends LayerData { id: ID; children?: Layer[] }
  interface Document { version: string; children: Layer[]; variables?: Record<string, Json>; [property: string]: unknown }
  type PanelBlock =
    | { type: "heading" | "text" | "code"; text: string }
    | { type: "stat"; label: string; value: string | number }
    | { type: "colors"; values: string[] }
    | { type: "action"; label?: string; command: ID; values?: Record<string, Field> }
  type Operation =
    | { op: "insert"; parent?: ID; node: LayerData }
    | { op: "update"; id: ID; set: Partial<LayerData> }
    | { op: "delete"; id: ID }
    | { op: "move"; id: ID; parent: ID; index?: number }
    | { op: "copy"; id: ID; parent?: ID; options?: Record<string, Json> }
    | { op: "replace"; id: ID; node: LayerData }
    | { op: "variables"; values: Record<string, Json> }
    | { op: "media"; file: FileOutput; pos?: Position; parent?: ID }
  /** Wire format on stdin for a native command. QuickJS sees these fields on argos. */
  interface Request {
    api: 1
    command: ID
    origin: Position
    page: ID
    values: Record<string, Field | undefined>
    selection: ID[]
    document?: Document
    bounds?: Record<ID, Bounds>
    storage?: Json
    resources: Record<string, FileInput>
    media: Record<ID, FileInput>
  }
  /** Entire stdout of an external command. Do not mix it with logs. */
  interface Response {
    operations?: Operation[]
    panel?: PanelBlock[]
    report?: string[]
    storage?: Json
    save?: FileOutput
  }
  interface API extends Request {
    get(id: ID): Layer | undefined
    layers(): Layer[]
    selected(): Layer[]
    bytes(base64: string): Uint8Array
    encode(data: ArrayLike<number>): string
    insert(node: LayerData, parent?: ID): void
    update(id: ID, set: Partial<LayerData>): void
    remove(id: ID): void
    move(id: ID, parent: ID, index?: number): void
    copy(id: ID, parent?: ID, options?: Record<string, Json>): void
    replace(id: ID, node: LayerData): void
    variables(values: Record<string, Json>): void
    mediaLayer(file: FileOutput, pos?: Position, parent?: ID): void
    report(text: string): void
    panel(blocks: PanelBlock[]): void
    remember(value: Json): void
    save(file: FileOutput): void
  }
}
declare const argos: Argos.API
