// `npm run seed` adds the template's books if the books collection is empty.
const mongoose = require('mongoose');
const { mongoUri } = require('./config');
const seedBooks = require('./seedBooks');

(async () => {
  await mongoose.connect(mongoUri);
  await seedBooks();
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
