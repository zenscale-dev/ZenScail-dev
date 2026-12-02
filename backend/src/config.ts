import "dotenv/config";

function need(name: string): string {
    const value = process.env[name];

    if (!value) throw new Error(`env is missing ${name}`);

    return value;
}

export const cfg = {
    port: Number(process.env.port ?? 3000),
    mongoUri: need("MONGO_URI")
};