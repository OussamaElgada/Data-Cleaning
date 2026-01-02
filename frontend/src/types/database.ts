export type DBType = 'MYSQL' | 'POSTGRES' | 'ORACLE' | 'MSSQL';

export interface DBConfig {
  type: DBType;
  host: string;
  port: number;
  dbName: string;
  username: string;
  password?: string;
}