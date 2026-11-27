import { createClient } from 'redis';

const redisClient = createClient({
    username: 'default',
    password: 'fqAnDr4myqbWcVYeIvsdhKCmJW7seuMV',
    socket: {
        host: 'riddle-experience-chin-46347.db.redis.io',
        port: 15288
    }
});

// client.on('error', err => console.log('Redis Client Error', err));


export default redisClient;