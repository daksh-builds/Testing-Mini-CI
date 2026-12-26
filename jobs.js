import { Queue, Worker } from 'bullmq';

const connection = {
    host: '127.0.0.1',
    port: 6379,
};

const myQueue = new Queue('Test', {
    connection,
});

async function addJobs() {
    try {
        await myQueue.add(
            'myJob1',
            { work: 'running' },
            { removeOnComplete: 1000, removeOnFail: 5000 }
        );

        await myQueue.add(
            'myJob2',
            { work: 'completed' },
            {
                removeOnComplete: {
                    age: 3600,
                    count: 1000,
                },
                removeOnFail: {
                    age: 24 * 3600,
                },
            }
        );

        console.log('Jobs added');

        const waiting = await myQueue.getWaiting();
        console.log('Waiting jobs:', waiting.length);

    } finally {
        await myQueue.close();
    }
}

const worker = new Worker(
    'Test',
    async (job) => {
        console.log(`Processing job ${job.id}:`, job.data);

        return { status: 'done' };
    },
    {
        connection,
        autorun: false,
    }
);

worker.on('completed', (job, returnvalue) => {
    console.log(`Job ${job.id} completed`);
    console.log('Return value:', returnvalue);
});

worker.on('failed', (job, error) => {
    console.log(`Job ${job?.id} failed:`, error.message);
});

async function main() {
    await addJobs();
    await worker.run();
}

main().catch(console.error);