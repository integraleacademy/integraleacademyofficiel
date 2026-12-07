import 'server-only';
import { createHash, randomUUID } from 'node:crypto';
import { link, mkdir, stat, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Prisma } from '@prisma/client';
import { getPrisma } from './db';

const stagingDirectory = join(tmpdir(), 'integrale-academy-staging-leads');

function isStaging() {
  return Boolean(process.env.STAGING_PUBLIC_CONTENT_PARTS);
}

export function publicLeadsAvailable() {
  return isStaging() || Boolean(process.env.DATABASE_URL);
}

function receiptPath(id: string) {
  return join(stagingDirectory, createHash('sha256').update(id).digest('hex') + '.json');
}

function hasFileError(err: unknown, code: string) {
  return err instanceof Error && 'code' in err && err.code === code;
}

export async function publicLeadExists(id: string) {
  if (isStaging()) {
    try {
      return (await stat(receiptPath(id))).isFile();
    } catch (err) {
      if (hasFileError(err, 'ENOENT')) return false;
      throw err;
    }
  }
  const db = await getPrisma();
  return Boolean(await db?.chatLead.findUnique({ where: { id }, select: { id: true } }));
}

export async function savePublicLead(data: Prisma.ChatLeadCreateInput): Promise<string> {
  if (isStaging()) {
    const id = data.id ?? randomUUID();
    await mkdir(stagingDirectory, { recursive: true, mode: 0o700 });
    const temporary = join(stagingDirectory, randomUUID() + '.tmp');
    await writeFile(temporary, JSON.stringify({ ...data, id, createdAt: new Date() }), { flag: 'wx', mode: 0o600 });
    try {
      await link(temporary, receiptPath(id));
    } catch (err) {
      if (!hasFileError(err, 'EEXIST')) throw err;
    } finally {
      await unlink(temporary);
    }
    return id;
  }
  const db = await getPrisma();
  if (!db) throw new Error('Public forms are unavailable.');
  if (data.id) {
    await db.chatLead.createMany({ data: [data], skipDuplicates: true });
    return data.id;
  }
  return (await db.chatLead.create({ data, select: { id: true } })).id;
}
