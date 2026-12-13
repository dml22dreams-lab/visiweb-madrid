const ADMIN_EMAIL = 'diego@visiwebmadrid.com';
const DEFAULT_OWNER = 'dml22dreams-lab';
const DEFAULT_REPO = 'visiweb-clientes';
const TEMPLATE_PATH = '_plantilla-base';

function corsHeaders(extra) {
  return Object.assign(
    {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    },
    extra || {}
  );
}

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status: status,
    headers: corsHeaders({ 'Content-Type': 'application/json' })
  });
}

function slugOk(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(slug || ''));
}

async function githubFetch(token, path, init) {
  const res = await fetch('https://api.github.com' + path, Object.assign({}, init || {}, {
    headers: Object.assign(
      {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + token,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'visiweb-madrid-panel'
      },
      (init && init.headers) || {}
    )
  }));
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (error) {
    data = { raw: text };
  }
  return { res: res, data: data };
}

async function verifyAdmin(context, authHeader) {
  const supabaseUrl = context.env.SUPABASE_URL || 'https://atcgrdfzyboqvdvtfymz.supabase.co';
  const anon =
    context.env.SUPABASE_ANON_KEY ||
    context.env.SUPABASE_KEY ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF0Y2dyZGZ6eWJvcXZkdnRmeW16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5OTc1NTksImV4cCI6MjEwNzU3MzU1OX0.LKMVrtcqd_suMUeyWeedPs5yuzTYLVbz7Lel9A0iKY8';
  const token = String(authHeader || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return { ok: false, error: 'Falta autorización' };
  const res = await fetch(supabaseUrl + '/auth/v1/user', {
    headers: {
      Authorization: 'Bearer ' + token,
      apikey: anon
    }
  });
  const user = await res.json().catch(function () {
    return null;
  });
  if (!res.ok || !user || !user.email) return { ok: false, error: 'Sesión inválida' };
  if (String(user.email).toLowerCase() !== ADMIN_EMAIL) {
    return { ok: false, error: 'Solo el administrador puede exportar la plantilla completa' };
  }
  return { ok: true, user: user };
}

async function listTemplateFiles(token, owner, repo, path, out) {
  const result = await githubFetch(
    token,
    '/repos/' + owner + '/' + repo + '/contents/' + encodeURI(path) + '?ref=main'
  );
  if (!result.res.ok) {
    throw new Error(
      (result.data && result.data.message) ||
        'No se pudo leer ' + path + ' en ' + owner + '/' + repo
    );
  }
  const entries = Array.isArray(result.data) ? result.data : [];
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    if (entry.type === 'dir') {
      await listTemplateFiles(token, owner, repo, entry.path, out);
    } else if (entry.type === 'file') {
      out.push(entry);
    }
  }
}

function decodeBase64ToBytes(rawBase64) {
  const raw = String(rawBase64 || '')
    .replace(/^data:[^;]+;base64,/i, '')
    .replace(/\s+/g, '');
  if (!raw) return new Uint8Array(0);
  const binary = atob(raw);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function getBlobContent(token, owner, repo, sha, path) {
  const result = await githubFetch(
    token,
    '/repos/' + owner + '/' + repo + '/git/blobs/' + encodeURIComponent(sha)
  );
  if (!result.res.ok) {
    throw new Error(
      (result.data && result.data.message) || 'No se pudo leer el blob de ' + path
    );
  }
  if (!result.data || result.data.content == null || result.data.content === '') {
    throw new Error('Contenido inválido en blob de ' + path);
  }
  return decodeBase64ToBytes(result.data.content);
}

async function downloadRawBytes(downloadUrl, path) {
  const res = await fetch(downloadUrl, {
    headers: { 'User-Agent': 'visiweb-madrid-panel', Accept: 'application/octet-stream' }
  });
  if (!res.ok) {
    throw new Error('No se pudo descargar ' + path + ' (' + res.status + ')');
  }
  return new Uint8Array(await res.arrayBuffer());
}

async function getFileContent(token, owner, repo, path) {
  const result = await githubFetch(
    token,
    '/repos/' + owner + '/' + repo + '/contents/' + encodeURI(path) + '?ref=main'
  );
  if (!result.res.ok) {
    throw new Error((result.data && result.data.message) || 'No se pudo leer ' + path);
  }
  if (!result.data || result.data.type !== 'file') {
    throw new Error('Contenido inválido en ' + path);
  }

  const size = Number(result.data.size) || 0;
  if (size > 95 * 1024 * 1024) {
    throw new Error('Archivo demasiado grande (' + path + ', ' + size + ' bytes)');
  }

  let bytes = null;
  const encoding = String(result.data.encoding || '').toLowerCase();
  const embedded =
    typeof result.data.content === 'string' ? String(result.data.content) : null;
  const hasEmbedded =
    embedded != null && encoding !== 'none' && (size === 0 || embedded.replace(/\s+/g, '').length > 0);

  if (hasEmbedded) {
    bytes = decodeBase64ToBytes(embedded);
  } else if (size === 0) {
    bytes = new Uint8Array(0);
  } else if (result.data.sha) {
    try {
      bytes = await getBlobContent(token, owner, repo, result.data.sha, path);
    } catch (blobError) {
      if (result.data.download_url) {
        bytes = await downloadRawBytes(result.data.download_url, path);
      } else {
        throw blobError;
      }
    }
  } else if (result.data.download_url) {
    bytes = await downloadRawBytes(result.data.download_url, path);
  }

  if (!bytes) {
    throw new Error('Contenido inválido en ' + path);
  }
  return bytes;
}

function textToBytes(text) {
  return new TextEncoder().encode(String(text || ''));
}

function crc32Table() {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = crc32Table();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function u16(n) {
  return [n & 0xff, (n >>> 8) & 0xff];
}

function u32(n) {
  return [n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff];
}

function concatBytes(parts) {
  let total = 0;
  for (let i = 0; i < parts.length; i++) total += parts[i].length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (let i = 0; i < parts.length; i++) {
    out.set(parts[i], offset);
    offset += parts[i].length;
  }
  return out;
}

function zipStore(files) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((Math.floor(now.getSeconds() / 2) || 0) & 0x1f);
  const dosDate =
    (((now.getFullYear() - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0xf) << 5) |
    (now.getDate() & 0x1f);

  for (let i = 0; i < files.length; i++) {
    const name = String(files[i].name || '').replace(/^\/+/, '');
    if (!name) continue;
    const data = files[i].data instanceof Uint8Array ? files[i].data : textToBytes(files[i].data || '');
    const nameBytes = textToBytes(name);
    const crc = crc32(data);
    const size = data.length;
    const localHeader = concatBytes([
      new Uint8Array([0x50, 0x4b, 0x03, 0x04]),
      new Uint8Array(u16(20)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(dosTime)),
      new Uint8Array(u16(dosDate)),
      new Uint8Array(u32(crc)),
      new Uint8Array(u32(size)),
      new Uint8Array(u32(size)),
      new Uint8Array(u16(nameBytes.length)),
      new Uint8Array(u16(0)),
      nameBytes,
      data
    ]);
    const centralHeader = concatBytes([
      new Uint8Array([0x50, 0x4b, 0x01, 0x02]),
      new Uint8Array(u16(20)),
      new Uint8Array(u16(20)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(dosTime)),
      new Uint8Array(u16(dosDate)),
      new Uint8Array(u32(crc)),
      new Uint8Array(u32(size)),
      new Uint8Array(u32(size)),
      new Uint8Array(u16(nameBytes.length)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(0)),
      new Uint8Array(u16(0)),
      new Uint8Array(u32(0)),
      new Uint8Array(u32(offset)),
      nameBytes
    ]);
    localParts.push(localHeader);
    centralParts.push(centralHeader);
    offset += localHeader.length;
  }

  const central = concatBytes(centralParts);
  const end = concatBytes([
    new Uint8Array([0x50, 0x4b, 0x05, 0x06]),
    new Uint8Array(u16(0)),
    new Uint8Array(u16(0)),
    new Uint8Array(u16(centralParts.length)),
    new Uint8Array(u16(centralParts.length)),
    new Uint8Array(u32(central.length)),
    new Uint8Array(u32(offset)),
    new Uint8Array(u16(0))
  ]);
  return concatBytes(localParts.concat([central, end]));
}

export async function onRequestPost(context) {
  try {
    const token = context.env.GITHUB_TOKEN;
    if (!token) return json(500, { error: 'Falta GITHUB_TOKEN en Cloudflare' });

    const auth = await verifyAdmin(context, context.request.headers.get('Authorization'));
    if (!auth.ok) return json(403, { error: auth.error });

    const body = await context.request.json();
    const slug = String((body && body.slug) || '')
      .trim()
      .toLowerCase();
    const dataJs = body && body.dataJs;
    const restaurantJson = body && body.restaurantJson;
    const promptText = body && body.promptText;
    const readmeText = body && body.readmeText;
    if (!slugOk(slug)) return json(400, { error: 'Slug inválido' });
    if (typeof dataJs !== 'string' || !dataJs.trim()) {
      return json(400, { error: 'Falta dataJs' });
    }

    const owner = context.env.GITHUB_OWNER || DEFAULT_OWNER;
    const repo = context.env.GITHUB_CLIENTES_REPO || DEFAULT_REPO;
    const templateOwner = context.env.GITHUB_TEMPLATE_OWNER || owner;
    const templateRepo = context.env.GITHUB_TEMPLATE_REPO || repo;
    const templatePath = context.env.GITHUB_TEMPLATE_PATH || TEMPLATE_PATH;

    const zipFiles = [];
    const folder = slug + '/';

    try {
      const files = [];
      await listTemplateFiles(token, templateOwner, templateRepo, templatePath, files);
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const relative = String(file.path || '').replace(
          new RegExp('^' + templatePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?'),
          ''
        );
        if (!relative || relative === 'data.js') continue;
        const bytes = await getFileContent(token, templateOwner, templateRepo, file.path);
        zipFiles.push({ name: folder + relative, data: bytes });
      }
    } catch (error) {
      // Sin plantilla: el ZIP sigue con los archivos de configuración.
    }

    function addText(name, text) {
      zipFiles.push({ name: folder + name, data: textToBytes(text) });
    }

    addText('data.js', dataJs);
    if (typeof restaurantJson === 'string' && restaurantJson.trim()) {
      addText('restaurant.json', restaurantJson);
    }
    if (typeof promptText === 'string' && promptText.trim()) {
      addText('PROMPT.txt', promptText);
    }
    if (typeof readmeText === 'string' && readmeText.trim()) {
      addText('LEEME.txt', readmeText);
    }

    const zipBytes = zipStore(zipFiles);
    return new Response(zipBytes, {
      status: 200,
      headers: corsHeaders({
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="' + slug + '-visiweb.zip"'
      })
    });
  } catch (error) {
    return json(500, { error: (error && error.message) || 'Error interno' });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders()
  });
}
