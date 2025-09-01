import { query } from '../db/index.js';
import { encrypt } from '../utils/crypto.js';

export async function listPlatforms() {
  const { rows } = await query(`select id, name from platforms order by name asc`);
  return rows;
}

export async function upsertUserPlatformCredentials({ userId, platformId, username, password }) {
  const encUser = username ? encrypt(username) : { iv: null, data: null };
  const encPass = password ? encrypt(password) : { iv: null, data: null };
  const { rows } = await query(
    `insert into user_platform_credentials (user_id, platform_id, enc_username, iv_username, enc_password, iv_password)
     values ($1,$2,$3,$4,$5,$6)
     on conflict (user_id, platform_id)
     do update set enc_username=excluded.enc_username, iv_username=excluded.iv_username,
                   enc_password=excluded.enc_password, iv_password=excluded.iv_password
     returning id`,
    [userId, platformId, encUser.data, encUser.iv, encPass.data, encPass.iv]
  );
  return rows[0];
}

export async function userHasPlatform({ userId, platformId }) {
  const { rows } = await query(
    `select 1 from user_platform_credentials where user_id=$1 and platform_id=$2`,
    [userId, platformId]
  );
  return !!rows[0];
}
