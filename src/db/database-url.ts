import 'dotenv/config';

export const createDatabaseUrl = (): string => {
  const { PGHOST, PGPORT = '5432', PGDATABASE, PGUSER, PGPASSWORD, PGSCHEMA = 'public' } = process.env;
  if (!PGHOST || !PGDATABASE || !PGUSER || PGPASSWORD === undefined) {
    throw new Error('Configura PGHOST, PGDATABASE, PGUSER y PGPASSWORD en el archivo .env.');
  }
  const schema = encodeURIComponent(PGSCHEMA);
  return `postgresql://${encodeURIComponent(PGUSER)}:${encodeURIComponent(PGPASSWORD)}@${PGHOST}:${PGPORT}/${encodeURIComponent(PGDATABASE)}?schema=${schema}`;
};
