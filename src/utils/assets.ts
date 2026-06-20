const assetModules = import.meta.glob('../assets/**/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

export function resolveAssetPath(assetPath?: string) {
  if (!assetPath) {
    return ''
  }

  const normalizedPath = assetPath.replaceAll('\\', '/')
  const fileName = normalizedPath.split('/').pop()

  const exactMatch = Object.entries(assetModules).find(([key]) =>
    key.endsWith(normalizedPath.replace('/src/', '../')),
  )

  if (exactMatch) {
    return exactMatch[1]
  }

  const fileMatch = Object.entries(assetModules).find(([key]) =>
    key.endsWith(`/${fileName}`),
  )

  return fileMatch?.[1] ?? assetPath
}
