require('dotenv').config();
const bcrypt = require('bcryptjs');

/**
 * Seed: Create initial admin user
 * Password: [PASSWORD]
 */
exports.seed = async function (knex) {
    const email = 'xyz@gmail.com';

    // Skip if admin already exists
    const existing = await knex('users').where({ email }).first();
    if (existing) {
        console.log(`⚠️  Admin user already exists (${email}), skipping seed.`);
        return;
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash('xyz', salt);

    await knex('users').insert({
        name: 'Admin',
        email,
        password_hash,
        role: 'admin',
        phone: '9999999999',
        status: 'ACTIVE',
    });

    console.log(`✅ Admin user created: ${email} | Password: xyz`);
};
