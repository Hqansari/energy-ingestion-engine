declare const _default: (() => {
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
    poolSize: number;
    ssl: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
    poolSize: number;
    ssl: boolean;
}>;
export default _default;
