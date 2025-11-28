console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');
console.log('PGHOST:', process.env.PGHOST ? 'SET' : 'NOT SET');
console.log('PGUSER:', process.env.PGUSER ? 'SET' : 'NOT SET');
console.log('All env vars with DATABASE or PG:');
Object.keys(process.env).filter(k => k.includes('DATABASE') || k.includes('PG')).forEach(k => {
  const val = process.env[k];
  console.log(`${k}: ${val ? val.substring(0, 20) + '...' : '(empty)'}`);
});
