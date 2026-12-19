const fs = require('fs');
const path = require('path');
const { neon } = require('@neondatabase/serverless');

const memory = { users: new Map(), ips: new Map(), alts: [], patterns: [], events: [], flags: new Map(), history: [], joins: [], blocklists: [], outcomes: [] };
let sql = null;
let initialized = false;
const defaults = [
  { pattern: '[a-z]{2,4}[0-9]{4,8}$', pattern_type: 'regex', score_addition: 20, description: 'Letters followed by many numbers' },
  { pattern: '[a-zA-Z0-9]{16,}', pattern_type: 'regex', score_addition: 15, description: 'Very long random string' },
  { pattern: '(user|member|discord|bot)[0-9]+', pattern_type: 'regex', score_addition: 25, description: 'Generic bot-like name' },
  { pattern: '([a-z])\\1{3,}', pattern_type: 'regex', score_addition: 20, description: 'Repeated characters' },
  { pattern: '(deleted|banned|null|undefined)', pattern_type: 'keyword', score_addition: 30, description: 'Suspicious keywords' }
];

// Keep this contract explicit: it is checked after every migration run so a partially
// provisioned or stale database fails at startup instead of failing on the first request.
const REQUIRED_SCHEMA = {
  schema_migrations: ['version', 'applied_at'],
  user_intelligence: ['user_id', 'username', 'avatar_hash', 'ip_address', 'account_created', 'risk_score', 'risk_level', 'confidence', 'profile_score', 'username_score', 'behavior_score', 'network_score', 'is_flagged', 'flag_reason', 'total_verifications', 'failed_verifications', 'guilds_seen', 'first_seen', 'last_seen', 'updated_at'],
  ip_records: ['ip_address', 'is_vpn', 'is_proxy', 'is_tor', 'is_datacenter', 'is_shared_network', 'country_code', 'region', 'asn', 'isp', 'risk_score', 'user_ids', 'flagged', 'flag_reason', 'last_seen', 'created_at'],
  ip_blocklists: ['cidr', 'source', 'kind'],
  alt_groups: ['id', 'primary_user_id', 'alt_user_id', 'confidence', 'reason', 'created_at'],
  username_patterns: ['id', 'pattern', 'pattern_type', 'score_addition', 'description', 'created_at'],
  behavior_events: ['id', 'user_id', 'guild_id', 'event_type', 'click_ms', 'metadata', 'created_at'],
  join_patterns: ['id', 'guild_id', 'user_id', 'joined_at', 'account_age_days', 'risk_score', 'was_raid'],
  risk_history: ['id', 'user_id', 'old_score', 'new_score', 'reason', 'changed_at'],
  flagged_accounts: ['user_id', 'reason', 'flagged_by', 'severity', 'active', 'created_at'],
  guild_baselines: ['guild_id', 'sample_count', 'join_count', 'fresh_join_count', 'raid_count', 'verification_successes', 'verification_failures', 'average_account_age_days', 'updated_at'],
  outcomes: ['id', 'user_id', 'guild_id', 'outcome', 'decided_by', 'created_at']
};

async function verifyDatabaseSchema(query) {
  const rows = await query(`SELECT table_name, column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = ANY($1::text[])`, [Object.keys(REQUIRED_SCHEMA)]);
  const present = new Set(rows.map(row => `${row.table_name}.${row.column_name}`));
  const missing = [];
  for (const [table, columns] of Object.entries(REQUIRED_SCHEMA)) {
    for (const column of columns) {
      if (!present.has(`${table}.${column}`)) missing.push(`${table}.${column}`);
    }
  }
  if (missing.length) {
    console.error(`[DB] Schema incomplete; missing ${missing.join(', ')}`);
    const error = new Error('DATABASE_SCHEMA_INCOMPLETE');
    error.code = 'DATABASE_SCHEMA_INCOMPLETE';
    throw error;
  }
  console.log(`[DB] Schema verified: ${Object.entries(REQUIRED_SCHEMA).flatMap(([table, columns]) => columns.map(column => `${table}.${column}`)).join(', ')}`);
}

async function initDB() {
  if (initialized) return;
  if (process.env.DATABASE_URL) {
    sql = neon(process.env.DATABASE_URL);
    await sql(`CREATE TABLE IF NOT EXISTS schema_migrations (version TEXT PRIMARY KEY, applied_at TIMESTAMPTZ DEFAULT NOW())`);
    const appliedRows = await sql('SELECT version FROM schema_migrations');
    const applied = new Set(appliedRows.map(row => row.version));
    const migrationDir = path.join(__dirname, 'migrations');
    const files = fs.readdirSync(migrationDir).filter(file => /^\d{3}_.*\.js$/.test(file)).sort();
    for (const file of files) {
      const version = file.slice(0, 3);
      if (applied.has(version)) continue;
      const migration = require(path.join(migrationDir, file));
      try {
        for (const statement of migration.statements) await sql(statement);
        await sql('INSERT INTO schema_migrations (version) VALUES ($1)', [version]);
        console.log(`[DB] Applied migration ${version} (${file})`);
      } catch (error) {
        console.error(`[DB] Migration ${version} failed: ${error.message}`);
        throw error;
      }
    }
    await verifyDatabaseSchema(sql);
  } else {
    memory.patterns.push(...defaults);
    console.warn('DATABASE_URL not set; using in-memory development store.');
  }
  initialized = true;
}
function getSql() { return sql; }
function getMemory() { return memory; }
async function getActiveFlag(userId) {
  const id = String(userId);
  if (sql) {
    const rows = await sql('SELECT user_id, reason, flagged_by, severity, active FROM flagged_accounts WHERE user_id=$1 AND active=TRUE', [id]);
    return rows[0] || null;
  }
  return memory.flags.get(id)?.active ? memory.flags.get(id) : null;
}
async function query(text, params = []) { if (!sql) throw new Error('DATABASE_UNAVAILABLE'); return sql.query(text, params); }
async function cleanupExpiredData() {
  if (!sql) return { skipped: true };
  const behaviorDays = Number(process.env.BEHAVIOR_RETENTION_DAYS) || 180;
  const networkDays = Number(process.env.NETWORK_RETENTION_DAYS) || 90;
  const outcomeDays = Number(process.env.OUTCOME_RETENTION_DAYS) || 365;
  await sql('DELETE FROM behavior_events WHERE created_at < NOW() - make_interval(days => $1)', [behaviorDays]);
  await sql('DELETE FROM ip_records WHERE last_seen < NOW() - make_interval(days => $1) AND flagged = FALSE', [networkDays]);
  await sql('DELETE FROM outcomes WHERE created_at < NOW() - make_interval(days => $1)', [outcomeDays]);
  return { behaviorDays, networkDays, outcomeDays };
}
module.exports = { initDB, getSql, getMemory, getActiveFlag, query, cleanupExpiredData, verifyDatabaseSchema, REQUIRED_SCHEMA };
