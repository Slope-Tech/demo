import type { NextApiRequest, NextApiResponse } from 'next'
import { getApiHost, getAuthHeaders } from '../../utils/creds'
import { parseLinkToken } from '../../utils/linkToken'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ iframeUrl: string } | { message: string }>
) {
  if (req.method !== 'POST') {
    res.status(404)
    return
  }

  const linkToken = parseLinkToken(req.body)
  if (!linkToken) {
    res.status(400).json({ message: 'Invalid link token' })
    return
  }

  const resp = await fetch(
    `${getApiHost()}/v4/user-links/${encodeURIComponent(linkToken)}/iframe-url?page=payments`,
    {
      method: 'post',
      headers: getAuthHeaders(),
    }
  )

  const data = await resp.json()
  if (!data?.iframeUrl) {
    res.status(500).json(data)
    return
  }

  res.status(200).json(data)
}
