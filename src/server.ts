import mongoose from 'mongoose';
import app from './app';
import config from './app/config';

let server;

async function main() {
  try {
    await mongoose.connect(config.database_url as string, {
      // Serverless pool sizing: each warm instance owns its own pool and
      // Mongoose defaults maxPoolSize to 100, so a few instances can exhaust
      // the Atlas M0 limit of 500 connections with idle sockets alone.
      maxPoolSize: 5,
      minPoolSize: 0,
      maxIdleTimeMS: 10000,
      serverSelectionTimeoutMS: 5000,
    });
    console.log('Connected with Mongoose !');
    server = app.listen(config.port, () => {
      console.log('The server is Running');
    });
  } catch (err) {
    console.log(err);
  }
}

main();
