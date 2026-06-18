const BASE_URL = 'https://dragonball-api.com/api'

function cleanParams(params = {}) {
  const cleaned = {}

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && String(value).trim() !== '') {
      cleaned[key] = String(value).trim()
    }
  })

  return cleaned
}

async function request(path, params = {}) {
  const url = new URL(`${BASE_URL}${path}`)
  const cleanedParams = cleanParams(params)

  Object.entries(cleanedParams).forEach(([key, value]) => {
    url.searchParams.append(key, value)
  })

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Error ${response.status}: no se pudo obtener información de la API`)
  }

  return response.json()
}

export function normalizeList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.items)) return data.items
  if (data?.id) return [data]
  return []
}

export async function getAllFromResource(resource, filters = {}) {
  const firstPage = await request(`/${resource}`, {
    page: 1,
    limit: 100,
    ...filters
  })

  const firstItems = normalizeList(firstPage)
  const totalPages = firstPage?.meta?.totalPages ?? 1

  if (totalPages <= 1) {
    return firstItems
  }

  const requests = []

  for (let page = 2; page <= totalPages; page++) {
    requests.push(
      request(`/${resource}`, {
        page,
        limit: 100,
        ...filters
      })
    )
  }

  const restPages = await Promise.all(requests)
  const restItems = restPages.flatMap((pageData) => normalizeList(pageData))

  return [...firstItems, ...restItems]
}

export function getCharacters({ page = 1, limit = 10, filters = {} } = {}) {
  return request('/characters', {
    page,
    limit,
    ...filters
  })
}

export function getAllCharacters(filters = {}) {
  return getAllFromResource('characters', filters)
}

export function getCharacterById(id) {
  return request(`/characters/${id}`)
}

export function getPlanets({ page = 1, limit = 10, filters = {} } = {}) {
  return request('/planets', {
    page,
    limit,
    ...filters
  })
}

export function getAllPlanets(filters = {}) {
  return getAllFromResource('planets', filters)
}

export function getPlanetById(id) {
  return request(`/planets/${id}`)
}

export function getUniqueValues(items, field) {
  return [...new Set(items.map((item) => item?.[field]).filter(Boolean))].sort()
}