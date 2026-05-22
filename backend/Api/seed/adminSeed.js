const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/furniture_store';
const adminEmail = process.env.ADMIN_EMAIL || 'admin@store.com';
const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
const adminUserName = process.env.ADMIN_USERNAME || 'admin';
const adminFirstName = process.env.ADMIN_FIRST_NAME || 'Admin';
const adminPhone = process.env.ADMIN_PHONE || '0000000000';
const adminCountry = process.env.ADMIN_COUNTRY || 'India';
const adminTown = process.env.ADMIN_TOWN || 'AdminTown';
const adminAddress = process.env.ADMIN_ADDRESS || 'Admin Address';

const runSeed = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const hashedPassword = bcrypt.hashSync(adminPassword, 10);
    const existingAdmin = await User.findOne({ Email: adminEmail, role: 'admin' });

    if (existingAdmin) {
      existingAdmin.UserName = adminUserName;
      existingAdmin.firstName = adminFirstName;
      existingAdmin.Phone = adminPhone;
      existingAdmin.Country = adminCountry;
      existingAdmin.Town = adminTown;
      existingAdmin.address = adminAddress;

      if (!bcrypt.compareSync(adminPassword, existingAdmin.password)) {
        existingAdmin.password = hashedPassword;
      }

      await existingAdmin.save();
      console.log('✅ Admin user updated:', adminEmail);
    } else {
      const admin = new User({
        UserName: adminUserName,
        password: hashedPassword,
        firstName: adminFirstName,
        Email: adminEmail,
        Phone: adminPhone,
        Country: adminCountry,
        Town: adminTown,
        address: adminAddress,
        role: 'admin',
      });

      await admin.save();
      console.log('✅ Admin user created:', adminEmail);
    }
  } catch (error) {
    console.error('❌ Admin seed failed:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

runSeed();
