import { createServer } from "node:http"
import { readFileSync } from "node:fs"


const conf = JSON.parse(readFileSync(new URL("./relay.json", import.meta.url), "utf8"))
const hits = new Map()


const allowed = ip => {
  const now = Date.now()
  const hit = hits.get(ip)

  if (!hit || now - hit.start > 60000) {
    hits.set(ip, { start: now, count: 1 })
    return true
  }

  hit.count++
  return hit.count <= conf.per_minute
}


const read = async req => {
  let body = ""
  for await (const part of req) {
    body += part
    if (body.length > 2000) throw new Error("too big")
  }
  return JSON.parse(body)
}


const field = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "")



const server = createServer(async (req, res) => {
  const end = code => res.writeHead(code).end()

  if (req.method !== "POST" || req.url !== "/report") return end(404)
  if (!allowed(req.socket.remoteAddress)) return end(429)

  let data
  try {
    data = await read(req)
  } catch {
    return end(400)
  }

  const user = field(data?.user, 32)
  const text = field(data?.text, 500)
  if (!user || !text) return end(400)

  try {
    const sent = await fetch(conf.webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: `**${user}**: ${text}`, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(8000)
    })
    end(sent.ok ? 204 : 502)
  } catch {
    end(502)
  }
})


setInterval(() => {
  const old = Date.now() - 60000
  for (const [ip, hit] of hits) if (hit.start < old) hits.delete(ip)
}, 60000).unref()


server.listen(conf.port, () => console.log(`relay on port ${conf.port}`))
