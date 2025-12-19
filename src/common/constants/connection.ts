export const connection: Connection = {
    CONNECTION_NAME: 'default',
    DB: 'postgres',
    DB_NAME: 'test',
}

export type Connection = {
    CONNECTION_NAME: string;
    DB: string;
    DB_NAME: string;
}