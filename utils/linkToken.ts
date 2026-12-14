// A link token is 32 random bytes in URL-safe base64, so it only ever contains these characters.
// The token is placed in the path of a request this server sends to the API with the merchant's
// credentials, so anything else (slashes, dots, '?', '#', encoded characters) must be refused
// before the URL is built.
const LINK_TOKEN_PATTERN = /^[A-Za-z0-9_-]{20,128}$/

// Reads `linkToken` from a JSON request body. Returns null unless it is a well-formed token.
export const parseLinkToken = (rawBody: unknown): string | null => {
  let body: unknown = rawBody
  if (typeof rawBody === 'string') {
    try {
      body = JSON.parse(rawBody)
    } catch {
      return null
    }
  }

  const linkToken = (body as { linkToken?: unknown } | null)?.linkToken
  if (typeof linkToken !== 'string' || !LINK_TOKEN_PATTERN.test(linkToken)) {
    return null
  }
  return linkToken
}
