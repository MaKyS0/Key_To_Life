// Run every test in a non-Kazakhstan timezone so any accidental use of
// local-time Date getters shows up as a failure.
process.env.TZ = 'America/New_York';
