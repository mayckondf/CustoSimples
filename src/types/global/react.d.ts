declare global {
  export type FC<T = {}> = React.FC<T & { children: React.ReactNode }>
}

export {}
